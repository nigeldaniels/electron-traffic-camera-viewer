#!/usr/bin/env python3
"""
YOLO v8 Vehicle Detection Server
Uses Apple GPU (MPS) for acceleration
Communicates with Electron app via WebSocket
"""

import asyncio
import json
import base64
import io
import time
from typing import Optional

import numpy as np
from PIL import Image
import torch
from ultralytics import YOLO

# WebSocket server
import websockets

# Configuration
HOST = "localhost"
PORT = 8765
MODEL_SIZE = "yolov8n.pt"  # nano model for speed, can use yolov8s.pt or yolov8m.pt for accuracy

# Vehicle class IDs in COCO dataset
VEHICLE_CLASSES = {
    2: 'car',
    3: 'motorcycle', 
    5: 'bus',
    7: 'truck'
}

class YOLODetector:
    def __init__(self):
        self.model: Optional[YOLO] = None
        self.device = self._get_device()
        print(f"🖥️  Using device: {self.device}")
        
    def _get_device(self) -> str:
        """Get the best available device (MPS for Apple GPU, CUDA, or CPU)"""
        if torch.backends.mps.is_available():
            return "mps"
        elif torch.cuda.is_available():
            return "cuda"
        else:
            return "cpu"
    
    def load_model(self):
        """Load YOLOv8 model"""
        print(f"📦 Loading YOLOv8 model ({MODEL_SIZE})...")
        self.model = YOLO(MODEL_SIZE)
        
        # Warm up the model on the target device
        print(f"🔥 Warming up model on {self.device}...")
        dummy = np.zeros((640, 640, 3), dtype=np.uint8)
        self.model.predict(dummy, device=self.device, verbose=False)
        print("✅ Model ready!")
        
    def detect_vehicles(self, image_data: bytes) -> dict:
        """
        Detect vehicles in an image
        
        Args:
            image_data: Base64 decoded image bytes
            
        Returns:
            Dictionary with detections and metadata
        """
        if self.model is None:
            return {"error": "Model not loaded"}
        
        start_time = time.time()
        
        # Decode image
        image = Image.open(io.BytesIO(image_data))
        img_width, img_height = image.size
        
        # Run inference
        results = self.model.predict(
            image,
            device=self.device,
            conf=0.25,  # Confidence threshold
            iou=0.45,   # NMS IoU threshold
            classes=list(VEHICLE_CLASSES.keys()),  # Only detect vehicles
            verbose=False
        )
        
        # Process results
        detections = []
        for result in results:
            boxes = result.boxes
            for box in boxes:
                cls_id = int(box.cls[0])
                conf = float(box.conf[0])
                xyxy = box.xyxy[0].cpu().numpy()
                
                # Normalize coordinates to 0-1 range
                x1, y1, x2, y2 = xyxy
                detection = {
                    "class": VEHICLE_CLASSES.get(cls_id, "vehicle"),
                    "confidence": round(conf, 3),
                    "bbox": {
                        "x": round(float(x1) / img_width, 4),
                        "y": round(float(y1) / img_height, 4),
                        "width": round(float(x2 - x1) / img_width, 4),
                        "height": round(float(y2 - y1) / img_height, 4)
                    }
                }
                detections.append(detection)
        
        inference_time = round((time.time() - start_time) * 1000, 1)
        
        return {
            "detections": detections,
            "count": len(detections),
            "inference_ms": inference_time,
            "device": self.device
        }


# Global detector instance
detector = YOLODetector()


async def handle_client(websocket):
    """Handle WebSocket client connections"""
    client_id = id(websocket)
    print(f"🔗 Client connected: {client_id}")
    
    try:
        async for message in websocket:
            try:
                data = json.loads(message)
                
                if data.get("type") == "detect":
                    # Decode base64 image
                    image_b64 = data.get("image", "")
                    if image_b64.startswith("data:"):
                        # Remove data URL prefix
                        image_b64 = image_b64.split(",")[1]
                    
                    image_bytes = base64.b64decode(image_b64)
                    
                    # Run detection
                    result = detector.detect_vehicles(image_bytes)
                    result["type"] = "detection_result"
                    result["camera_id"] = data.get("camera_id", "unknown")
                    
                    await websocket.send(json.dumps(result))
                    
                elif data.get("type") == "ping":
                    await websocket.send(json.dumps({
                        "type": "pong",
                        "device": detector.device,
                        "model": MODEL_SIZE
                    }))
                    
            except json.JSONDecodeError:
                await websocket.send(json.dumps({"error": "Invalid JSON"}))
            except Exception as e:
                await websocket.send(json.dumps({"error": str(e)}))
                
    except websockets.exceptions.ConnectionClosed:
        pass
    finally:
        print(f"🔌 Client disconnected: {client_id}")


async def main():
    """Main server entry point"""
    print("=" * 50)
    print("🚗 YOLO Vehicle Detection Server")
    print("=" * 50)
    
    # Load model
    detector.load_model()
    
    # Start WebSocket server
    print(f"🌐 Starting WebSocket server on ws://{HOST}:{PORT}")
    async with websockets.serve(handle_client, HOST, PORT):
        print("✅ Server running! Waiting for connections...")
        await asyncio.Future()  # Run forever


if __name__ == "__main__":
    asyncio.run(main())
