// ============================================
// BAY AREA PUBLIC CAMERA DATA - LIVE HLS STREAMS
// Sources: Caltrans District 4 CCTV API
// Stream Format: HLS (HTTP Live Streaming)
// ============================================

const OAKLAND_CAMERAS = [
  {
    id: 'cam-0',
    name: 'I-580 : West of SR-24',
    type: 'highway',
    lat: 37.82539,
    lng: -122.27291,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_JWO_24_IC.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv102i580westofsr24/tv102i580westofsr24.jpg',
    description: 'I-580 MacArthur Freeway'
  },
  {
    id: 'cam-1',
    name: 'I-80 : West of Ashby Avenue',
    type: 'highway',
    lat: 37.84672,
    lng: -122.29806,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E80_JWO_ASHBY_Av.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv516i80westofashbyavenue/tv516i80westofashbyavenue.jpg',
    description: 'I-80 Emeryville'
  },
  {
    id: 'cam-2',
    name: 'I-880 : 66th Avenue',
    type: 'highway',
    lat: 37.75385,
    lng: -122.20864,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/S880_at_66th_Av.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvb21i88066thavenue/tvb21i88066thavenue.jpg',
    description: 'I-880 Nimitz Freeway'
  },
  {
    id: 'cam-3',
    name: 'I-80 : Powell Street Onramp',
    type: 'highway',
    lat: 37.84002,
    lng: -122.29745,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W80_at_Powell_St_OR.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvh03i80powellstreetonramp/tvh03i80powellstreetonramp.jpg',
    description: 'I-80 Emeryville'
  },
  {
    id: 'cam-4',
    name: 'I-580 : East of Grand Avenue',
    type: 'highway',
    lat: 37.81133,
    lng: -122.25017,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E580_JEO_Grand_Av.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva45i580justeastofgrandavenue/tva45i580justeastofgrandavenue.jpg',
    description: 'I-580 Lake Merritt'
  },
  {
    id: 'cam-5',
    name: 'MacArthur Maze : I-880/I-580/I-80',
    type: 'highway',
    lat: 37.82854,
    lng: -122.29346,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E80_at_580_880.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv119i880i580i80/tv119i880i580i80.jpg',
    description: 'MacArthur Maze Interchange'
  },
  {
    id: 'cam-6',
    name: 'I-80 : Ashby',
    type: 'highway',
    lat: 37.85214,
    lng: -122.29996,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W80_at_Ashby.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv121i80ashby/tv121i80ashby.jpg',
    description: 'I-80 Berkeley'
  },
  {
    id: 'cam-7',
    name: 'Bay Bridge : Incline',
    type: 'highway',
    lat: 37.82221,
    lng: -122.3252,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W80_at_SFOBB_Incline.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvd36i80sfobbatincline/tvd36i80sfobbatincline.jpg',
    description: 'Bay Bridge Oakland Side'
  },
  {
    id: 'cam-8',
    name: 'I-80 : Ashby Avenue Onramp',
    type: 'highway',
    lat: 37.848985,
    lng: -122.298151,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E80_at_Ashby_Av_OR.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvh04i80ashbyavenueonramp/tvh04i80ashbyavenueonramp.jpg',
    description: 'I-80 Berkeley'
  },
  {
    id: 'cam-9',
    name: 'I-80 : Powell Street',
    type: 'highway',
    lat: 37.83565,
    lng: -122.29603,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W80_at_Powell_St.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv107i80powellstreet/tv107i80powellstreet.jpg',
    description: 'I-80 Emeryville'
  },
  {
    id: 'cam-10',
    name: 'SR-123 : 40th Street North',
    type: 'intersection',
    lat: 37.83082,
    lng: -122.27996,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N123_at_40th_St_North_View.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/t250nsr12340thstreetlookingnorth/t250nsr12340thstreetlookingnorth.jpg',
    description: 'San Pablo Ave at 40th'
  },
  {
    id: 'cam-11',
    name: 'SR-123 : 40th Street West',
    type: 'intersection',
    lat: 37.83095,
    lng: -122.27965,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N123_at_40th_St_West_View.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/t250wsr12340thstreetlookingwest/t250wsr12340thstreetlookingwest.jpg',
    description: 'San Pablo Ave at 40th'
  },
  {
    id: 'cam-12',
    name: 'SR-123 : 40th Street East',
    type: 'intersection',
    lat: 37.83111,
    lng: -122.28016,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N123_at_40th_St_East_View.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/t250esr12340thstreetlookingeast/t250esr12340thstreetlookingeast.jpg',
    description: 'San Pablo Ave at 40th'
  },
  {
    id: 'cam-13',
    name: 'SR-123 : 40th Street South',
    type: 'intersection',
    lat: 37.83125,
    lng: -122.27982,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N123_at_40th_St_South_View.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/t250ssr12340thstreetlookingsouth/t250ssr12340thstreetlookingsouth.jpg',
    description: 'San Pablo Ave at 40th'
  },
  {
    id: 'cam-14',
    name: 'Posey Tube Entrance',
    type: 'highway',
    lat: 37.785477,
    lng: -122.276529,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E260_POSEY_TUBE_TUNNEL_ENTRANCE.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva02sr260poseytubetunnelentrance/tva02sr260poseytubetunnelentrance.jpg',
    description: 'Tunnel to Alameda'
  },
  {
    id: 'cam-15',
    name: 'I-580 : High Street',
    type: 'highway',
    lat: 37.786788,
    lng: -122.19642,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E580_at_High_St.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva40i580highstreet/tva40i580highstreet.jpg',
    description: 'I-580 East Oakland'
  },
  {
    id: 'cam-16',
    name: 'I-580 : 35th Avenue',
    type: 'highway',
    lat: 37.794316,
    lng: -122.205408,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_at_35th_Av.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva41i58035thavenue/tva41i58035thavenue.jpg',
    description: 'I-580 Fruitvale'
  },
  {
    id: 'cam-17',
    name: 'I-580 : Beaumont Avenue',
    type: 'highway',
    lat: 37.800621,
    lng: -122.228337,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E580_JEO_Beaumont_Av.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva42i580justeastofbeaumontavenue/tva42i580justeastofbeaumontavenue.jpg',
    description: 'I-580 Oakland'
  },
  {
    id: 'cam-18',
    name: 'I-580 : Grand Lakeshore',
    type: 'highway',
    lat: 37.811325,
    lng: -122.250178,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E580_at_Grand_Lakeshore.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva43i580grandlakeshore/tva43i580grandlakeshore.jpg',
    description: 'I-580 Lake Merritt'
  },
  {
    id: 'cam-19',
    name: 'I-880 : High Street',
    type: 'highway',
    lat: 37.77124,
    lng: -122.22225,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N880_at_High_St.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvb23i880highstreet/tvb23i880highstreet.jpg',
    description: 'I-880 Nimitz Freeway'
  },
  {
    id: 'cam-20',
    name: 'SR-24 : Junction I-980',
    type: 'highway',
    lat: 37.82904,
    lng: -122.26748,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W24_JEO_JCT_980.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv103sr24w24jeojct980/tv103sr24w24jeojct980.jpg',
    description: 'SR-24 at I-980'
  },
  {
    id: 'cam-21',
    name: 'Webster Tube Entrance',
    type: 'highway',
    lat: 37.7967,
    lng: -122.2733,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W260_WEBSTER_ST_TUNNEL_ENTRANCE.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva01sr260webstersttunnelentrance/tva01sr260webstersttunnelentrance.jpg',
    description: 'Tunnel to Alameda'
  },
  {
    id: 'cam-22',
    name: 'SR-24 : Telegraph Avenue',
    type: 'highway',
    lat: 37.84008,
    lng: -122.26424,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W24_at_Telegraph.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv113sr24attelegraph/tv113sr24attelegraph.jpg',
    description: 'SR-24 North Oakland'
  },
  // Jack London Square Area
  {
    id: 'cam-23',
    name: 'SR-260 : Posey Tube Tunnel',
    type: 'tunnel',
    lat: 37.785477,
    lng: -122.276529,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E260_POSEY_TUBE_TUNNEL_ENTRANCE.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva02sr260poseytubetunnelentrance/tva02sr260poseytubetunnelentrance.jpg',
    description: 'Jack London Square - Alameda Tunnel'
  },
  {
    id: 'cam-24',
    name: 'SR-260 : Webster St Tunnel',
    type: 'tunnel',
    lat: 37.7967,
    lng: -122.2733,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W260_WEBSTER_ST_TUNNEL_ENTRANCE.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva01sr260webstersttunnelentrance/tva01sr260webstersttunnelentrance.jpg',
    description: 'Jack London Square - Webster Tunnel'
  }
];

// Walnut Creek / Pleasant Hill / Concord Area Cameras
const WALNUT_CREEK_CAMERAS = [
  {
    id: 'wc-0',
    name: 'I-680 : North Main Street',
    type: 'highway',
    lat: 37.91497,
    lng: -122.06656,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/S680_at_N_Main_St.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv216i680northmainstreet/tv216i680northmainstreet.jpg',
    description: 'I-680 Walnut Creek'
  },
  {
    id: 'wc-1',
    name: 'SR-4 : Port Chicago Highway',
    type: 'highway',
    lat: 38.009284,
    lng: -122.022297,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E4_at_Port_Chicago_Hwy.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvf40sr4portchicagohwy/tvf40sr4portchicagohwy.jpg',
    description: 'SR-4 Concord'
  },
  {
    id: 'wc-2',
    name: 'I-680 : South of SR-242',
    type: 'highway',
    lat: 37.956922,
    lng: -122.052452,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N680_JSO_JCT_242.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv817i680southofsr242/tv817i680southofsr242.jpg',
    description: 'I-680 Pleasant Hill'
  },
  {
    id: 'wc-3',
    name: 'SR-242 : Concord Avenue',
    type: 'highway',
    lat: 37.978452,
    lng: -122.04342,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N242_at_Concord_Av.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv826sr242atconcordav/tv826sr242atconcordav.jpg',
    description: 'SR-242 Concord'
  },
  {
    id: 'wc-4',
    name: 'I-680 : North of Monument Blvd',
    type: 'highway',
    lat: 37.950758,
    lng: -122.05631,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/S680_NOF_Monument_Bl.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv818i680northofmonumentblvd/tv818i680northofmonumentblvd.jpg',
    description: 'I-680 Pleasant Hill'
  },
  {
    id: 'wc-5',
    name: 'I-680 : Oak Park Boulevard',
    type: 'highway',
    lat: 37.93318,
    lng: -122.05978,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N680_at_Oak_Park_Bl.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv205i680oakparkbl/tv205i680oakparkbl.jpg',
    description: 'I-680 Pleasant Hill'
  },
  {
    id: 'wc-6',
    name: 'SR-242 : Clayton Road',
    type: 'highway',
    lat: 37.96943,
    lng: -122.04828,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/S242_at_Clayton_Rd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvf35sr242claytonroad/tvf35sr242claytonroad.jpg',
    description: 'SR-242 Concord'
  },
  {
    id: 'wc-7',
    name: 'SR-24 : I-680 Junction',
    type: 'highway',
    lat: 37.8955,
    lng: -122.07614,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E24_at_JCT_680.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv212sr24i680/tv212sr24i680.jpg',
    description: 'SR-24/I-680 Walnut Creek'
  },
  {
    id: 'wc-8',
    name: 'SR-242 : Grant St / Solano Way',
    type: 'highway',
    lat: 37.98975,
    lng: -122.03995,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N242_at_Grant_St_Solano_Wy_OR.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv827sr242atgrantstsolanowyor/tv827sr242atgrantstsolanowyor.jpg',
    description: 'SR-242 Concord'
  }
];

// Alameda County Cameras (Fremont, Hayward, Union City, Livermore, etc.)
const ALAMEDA_CAMERAS = [
  {
    id: 'al-0',
    name: 'I-580 : Tassajara Road',
    type: 'highway',
    lat: 37.70189,
    lng: -121.87167,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_at_Tassajara_Rd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva49i580tassajara/tva49i580tassajara.jpg',
    description: 'I-580 - Dublin'
  },
  {
    id: 'al-1',
    name: 'I-880 : SR-84 Junction',
    type: 'highway',
    lat: 37.56423,
    lng: -122.03965,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/S880_at_JCT_84.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvb11i880atjct84/tvb11i880atjct84.jpg',
    description: 'I-880 - Fremont'
  },
  {
    id: 'al-2',
    name: 'I-880 : North of SR-238',
    type: 'highway',
    lat: 37.69428,
    lng: -122.1437,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/S880_JNO_JCT_238.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvb17i880justnorthofsr238/tvb17i880justnorthofsr238.jpg',
    description: 'I-880 - San Leandro'
  },
  {
    id: 'al-3',
    name: 'I-880 : Paseo Grande',
    type: 'highway',
    lat: 37.68112,
    lng: -122.12463,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/S880_at_Paseo_Grande_OC.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv711i880paseograndeovercross/tv711i880paseograndeovercross.jpg',
    description: 'I-880 - San Lorenzo'
  },
  {
    id: 'al-4',
    name: 'I-580/I-680 Interchange',
    type: 'highway',
    lat: 37.7015,
    lng: -121.92204,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N680_at_580_680_IC.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva35i580i680/tva35i580i680.jpg',
    description: 'I-580/I-680 - Dublin'
  },
  {
    id: 'al-5',
    name: 'SR-84 : Vallecitos Road',
    type: 'highway',
    lat: 37.632761,
    lng: -121.80197,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E84_at_Vallecitos_Rd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva31sr84vallecitosroad/tva31sr84vallecitosroad.jpg',
    description: 'SR-84 - Pleasanton'
  },
  {
    id: 'al-6',
    name: 'SR-238 : East Lewelling',
    type: 'highway',
    lat: 37.688733,
    lng: -122.107255,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/S238_at_E_Lewelling_OR.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva16sr238eastlewellingonramp/tva16sr238eastlewellingonramp.jpg',
    description: 'SR-238 - Hayward'
  },
  {
    id: 'al-7',
    name: 'SR-238 : Ashland',
    type: 'highway',
    lat: 37.69023,
    lng: -122.124618,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/S238_NOF_Ashland_UC.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva15sr238northofashlandundercross/tva15sr238northofashlandundercross.jpg',
    description: 'SR-238 - San Lorenzo'
  },
  {
    id: 'al-8',
    name: 'Posey Tube Entrance',
    type: 'highway',
    lat: 37.785477,
    lng: -122.276529,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E260_POSEY_TUBE_TUNNEL_ENTRANCE.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva02sr260poseytubetunnelentrance/tva02sr260poseytubetunnelentrance.jpg',
    description: 'SR-260 - Alameda'
  },
  {
    id: 'al-9',
    name: 'I-580 : I-205 Junction',
    type: 'highway',
    lat: 37.739219,
    lng: -121.557182,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_JEO_JCT_205.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv842i580justeastofi205/tv842i580justeastofi205.jpg',
    description: 'I-580 - Tracy'
  },
  {
    id: 'al-10',
    name: 'I-580 : First Street',
    type: 'highway',
    lat: 37.703039,
    lng: -121.740613,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_at_First_St.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva37i580firststreet/tva37i580firststreet.jpg',
    description: 'I-580 - Livermore'
  },
  {
    id: 'al-11',
    name: 'I-580 : El Charro Road',
    type: 'highway',
    lat: 37.700833,
    lng: -121.834103,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E580_EOF_El_Charro_Rd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva24i580eastofelcharroroad/tva24i580eastofelcharroroad.jpg',
    description: 'I-580 - Pleasanton'
  },
  {
    id: 'al-12',
    name: 'I-580 : SR-238',
    type: 'highway',
    lat: 37.690899,
    lng: -122.098599,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N238_at_238_580_IC.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva46i580sr238/tva46i580sr238.jpg',
    description: 'I-580 - Castro Valley'
  },
  {
    id: 'al-13',
    name: 'I-880 : Auto Mall Parkway N',
    type: 'highway',
    lat: 37.508077,
    lng: -121.967868,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N880_AT_AUTO_MALL_PKWY.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvb05i880automallparkway/tvb05i880automallparkway.jpg',
    description: 'I-880 - Fremont'
  },
  {
    id: 'al-14',
    name: 'I-880 : SR-92 Junction',
    type: 'highway',
    lat: 37.645829,
    lng: -122.094898,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/S880_at_JCT_92.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv704i880atjct92/tv704i880atjct92.jpg',
    description: 'I-880 - Hayward'
  },
  {
    id: 'al-15',
    name: 'I-880 : Stevenson Blvd',
    type: 'highway',
    lat: 37.52276,
    lng: -121.9872,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N880_at_Stevenson_Bl.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva63i880stevensonboulevard/tva63i880stevensonboulevard.jpg',
    description: 'I-880 - Fremont'
  },
  {
    id: 'al-16',
    name: 'SR-92 : West of I-880',
    type: 'highway',
    lat: 37.64175,
    lng: -122.09512,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E92_JWO_JCT_880.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tve14sr92justwestofi880/tve14sr92justwestofi880.jpg',
    description: 'SR-92 - Hayward'
  },
  {
    id: 'al-17',
    name: 'I-880 : Auto Mall Parkway S',
    type: 'highway',
    lat: 37.50732,
    lng: -121.96815,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/S880_AT_AUTO_MALL_PKWY.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva62i880s880atautomallpkwy/tva62i880s880atautomallpkwy.jpg',
    description: 'I-880 - Fremont'
  },
  {
    id: 'al-18',
    name: 'I-680 : Paloma Way',
    type: 'highway',
    lat: 37.61562,
    lng: -121.87722,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/S680_Before_Paloma_Wy_OFR.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva13i680palomaway/tva13i680palomaway.jpg',
    description: 'I-680 - Sunol'
  },
  {
    id: 'al-19',
    name: 'I-680 : Koopman Road',
    type: 'highway',
    lat: 37.60116,
    lng: -121.8719,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N680_at_Koopman_Rd_UC.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva05i680atkoopmanrduc/tva05i680atkoopmanrduc.jpg',
    description: 'I-680 - Sunol'
  },
  {
    id: 'al-20',
    name: 'I-680 : Sunol Boulevard',
    type: 'highway',
    lat: 37.64033,
    lng: -121.88451,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N680_at_Sunol_Bl.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva07i680atsunolbl/tva07i680atsunolbl.jpg',
    description: 'I-680 - Pleasanton'
  },
  {
    id: 'al-21',
    name: 'I-680 : Sheridan Road',
    type: 'highway',
    lat: 37.56166,
    lng: -121.90489,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N680_at_Sheridan_Rd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva22i680atsheridanrd/tva22i680atsheridanrd.jpg',
    description: 'I-680 - Fremont'
  },
  {
    id: 'al-22',
    name: 'I-880 : Fremont Blvd Loop',
    type: 'highway',
    lat: 37.49314,
    lng: -121.94823,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N880_AT_FREMONT_BL_LOOP_OR.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva61i880atfremontblloopor/tva61i880atfremontblloopor.jpg',
    description: 'I-880 - Fremont'
  },
  {
    id: 'al-23',
    name: 'I-680 : Scott Creek Road',
    type: 'highway',
    lat: 37.46603,
    lng: -121.90594,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/S680_AT_SCOTT_CREEK_RD.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva26i680atscottcreekrd/tva26i680atscottcreekrd.jpg',
    description: 'I-680 - Fremont'
  },
  {
    id: 'al-24',
    name: 'I-680 : Mission Boulevard',
    type: 'highway',
    lat: 37.49556,
    lng: -121.92365,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/S680_at_262.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva23i680atmissionbl262/tva23i680atmissionbl262.jpg',
    description: 'I-680 - Fremont'
  }
];

// Pleasanton / Dublin / Livermore Cameras
const PLEASANTON_CAMERAS = [
  {
    id: 'pl-0',
    name: 'I-580 : Tassajara Road',
    type: 'highway',
    lat: 37.70189,
    lng: -121.87167,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_at_Tassajara_Rd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva49i580tassajara/tva49i580tassajara.jpg',
    description: 'I-580 - Dublin'
  },
  {
    id: 'pl-1',
    name: 'I-580/I-680 Interchange',
    type: 'highway',
    lat: 37.7015,
    lng: -121.92204,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N680_at_580_680_IC.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva35i580i680/tva35i580i680.jpg',
    description: 'I-580/I-680 - Dublin'
  },
  {
    id: 'pl-2',
    name: 'SR-84 : Vallecitos Road',
    type: 'highway',
    lat: 37.632761,
    lng: -121.80197,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E84_at_Vallecitos_Rd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva31sr84vallecitosroad/tva31sr84vallecitosroad.jpg',
    description: 'SR-84 - Pleasanton'
  },
  {
    id: 'pl-3',
    name: 'I-580 : First Street',
    type: 'highway',
    lat: 37.703039,
    lng: -121.740613,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_at_First_St.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva37i580firststreet/tva37i580firststreet.jpg',
    description: 'I-580 - Livermore'
  },
  {
    id: 'pl-4',
    name: 'I-580 : El Charro Road',
    type: 'highway',
    lat: 37.700833,
    lng: -121.834103,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E580_EOF_El_Charro_Rd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva24i580eastofelcharroroad/tva24i580eastofelcharroroad.jpg',
    description: 'I-580 - Pleasanton'
  },
  {
    id: 'pl-5',
    name: 'I-680 : Sunol Boulevard',
    type: 'highway',
    lat: 37.64033,
    lng: -121.88451,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N680_at_Sunol_Bl.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva07i680atsunolbl/tva07i680atsunolbl.jpg',
    description: 'I-680 - Pleasanton'
  }
];

// Bay & Bridges - Water views across SF Bay
const BAY_BRIDGES_CAMERAS = [
  {
    id: 'bay-0',
    name: 'Bay Bridge : SAS Tower East',
    type: 'bridge',
    lat: 37.81526,
    lng: -122.35855,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W80_at_SAS_Tower.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvd32i80baybridgesastowereast/tvd32i80baybridgesastowereast.jpg',
    description: 'Bay Bridge Suspension Tower'
  },
  {
    id: 'bay-1',
    name: 'Bay Bridge : SAS Tower West',
    type: 'bridge',
    lat: 37.81525,
    lng: -122.35858,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E80_at_SAS_Tower.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvd33i80baybridgesastowerwest/tvd33i80baybridgesastowerwest.jpg',
    description: 'Bay Bridge Suspension Tower'
  },
  {
    id: 'bay-2',
    name: 'Bay Bridge : Oakland Incline',
    type: 'bridge',
    lat: 37.82221,
    lng: -122.3252,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W80_at_SFOBB_Incline.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvd36i80sfobbatincline/tvd36i80sfobbatincline.jpg',
    description: 'Bay Bridge Oakland Side'
  },
  {
    id: 'bay-3',
    name: 'Bay Bridge : SF Lower Deck',
    type: 'bridge',
    lat: 37.78432,
    lng: -122.39341,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E80_at_Lower_Deck_Bryant_St_OR.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvd22i80sfobblowerdecksterlingonramp/tvd22i80sfobblowerdecksterlingonramp.jpg',
    description: 'Bay Bridge San Francisco'
  },
  {
    id: 'bay-4',
    name: 'Richmond Bridge : Toll Plaza',
    type: 'bridge',
    lat: 37.931835,
    lng: -122.401274,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E580_at_Toll_Plaza.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvr45i580attollplaza/tvr45i580attollplaza.jpg',
    description: 'Richmond-San Rafael Bridge'
  },
  {
    id: 'bay-5',
    name: 'Richmond Bridge : Upper Deck Pier 59',
    type: 'bridge',
    lat: 37.932998,
    lng: -122.412013,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_Upper_Deck_Pier_59.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvr01i580upperdeckpier59/tvr01i580upperdeckpier59.jpg',
    description: 'Richmond-San Rafael Bridge'
  },
  {
    id: 'bay-6',
    name: 'Richmond Bridge : Truss Tower Pier 48',
    type: 'bridge',
    lat: 37.933877,
    lng: -122.425199,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_Upper_Deck_Truss_Tower_Pier_48.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvr03i580upperdecktrusstowerpier48/tvr03i580upperdecktrusstowerpier48.jpg',
    description: 'Richmond-San Rafael Bridge'
  },
  {
    id: 'bay-7',
    name: 'Richmond Bridge : Upper Deck Pier 47',
    type: 'bridge',
    lat: 37.934133,
    lng: -122.428951,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_Upper_Deck_Pier_47.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvr04i580upperdeckpier47/tvr04i580upperdeckpier47.jpg',
    description: 'Richmond-San Rafael Bridge'
  },
  {
    id: 'bay-8',
    name: 'Richmond Bridge : Lower Deck Pier 36',
    type: 'bridge',
    lat: 37.934839,
    lng: -122.441144,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E580_Lower_Deck_Pier_36.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvr31i580lowerdeckpier36/tvr31i580lowerdeckpier36.jpg',
    description: 'Richmond-San Rafael Bridge'
  },
  {
    id: 'bay-9',
    name: 'Richmond Bridge : Upper Deck Pier 34',
    type: 'bridge',
    lat: 37.935259,
    lng: -122.446566,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_Upper_Deck_Pier_34.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvr08i580upperdeckpier34/tvr08i580upperdeckpier34.jpg',
    description: 'Richmond-San Rafael Bridge'
  },
  {
    id: 'bay-10',
    name: 'Richmond Bridge : Lower Deck Pier 21',
    type: 'bridge',
    lat: 37.938178,
    lng: -122.460142,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E580_Lower_Deck_Pier_21.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvr23i580lowerdeckpier21/tvr23i580lowerdeckpier21.jpg',
    description: 'Richmond-San Rafael Bridge'
  },
  {
    id: 'bay-11',
    name: 'Richmond Bridge : Upper Deck Pier 16',
    type: 'bridge',
    lat: 37.939163,
    lng: -122.462915,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_Upper_Deck_Pier_16.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvr10i580upperdeckpier16/tvr10i580upperdeckpier16.jpg',
    description: 'Richmond-San Rafael Bridge'
  },
  {
    id: 'bay-12',
    name: 'Richmond Bridge : Lower Deck Pier 16',
    type: 'bridge',
    lat: 37.939074,
    lng: -122.462961,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E580_Lower_Deck_Pier_16.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvr22i580lowerdeckpier16/tvr22i580lowerdeckpier16.jpg',
    description: 'Richmond-San Rafael Bridge'
  },
  {
    id: 'bay-13',
    name: 'Benicia-Martinez Bridge : Skyway',
    type: 'bridge',
    lat: 38.040283,
    lng: -122.119568,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N680_Benicia_Martinez_Skyway.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv792i680beniciamartinezskyway/tv792i680beniciamartinezskyway.jpg',
    description: 'Carquinez Strait'
  },
  {
    id: 'bay-14',
    name: 'Webster Tube : Oakland Entrance',
    type: 'tunnel',
    lat: 37.7967,
    lng: -122.2733,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W260_WEBSTER_ST_TUNNEL_ENTRANCE.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva01sr260webstersttunnelentrance/tva01sr260webstersttunnelentrance.jpg',
    description: 'Oakland-Alameda Tube'
  },
  {
    id: 'bay-15',
    name: 'Posey Tube : Alameda Entrance',
    type: 'tunnel',
    lat: 37.785477,
    lng: -122.276529,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E260_POSEY_TUBE_TUNNEL_ENTRANCE.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tva02sr260poseytubetunnelentrance/tva02sr260poseytubetunnelentrance.jpg',
    description: 'Oakland-Alameda Tube'
  }
];

// Berkeley / Richmond Area Cameras
const BERKELEY_CAMERAS = [
  {
    id: 'bk-0',
    name: 'I-80 : Ashby',
    type: 'highway',
    lat: 37.85214,
    lng: -122.29996,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W80_at_Ashby.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv121i80ashby/tv121i80ashby.jpg',
    description: 'I-80 - Berkeley'
  },
  {
    id: 'bk-1',
    name: 'I-80 : Ashby Avenue Onramp',
    type: 'highway',
    lat: 37.848985,
    lng: -122.298151,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E80_at_Ashby_Av_OR.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvh04i80ashbyavenueonramp/tvh04i80ashbyavenueonramp.jpg',
    description: 'I-80 - Berkeley'
  },
  {
    id: 'bk-2',
    name: 'I-80 : Gilman Street',
    type: 'highway',
    lat: 37.87775,
    lng: -122.30771,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W80_at_Gilman_St.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv515i80gilmanstreet/tv515i80gilmanstreet.jpg',
    description: 'I-80 - Berkeley'
  },
  {
    id: 'bk-3',
    name: 'I-80 : Carlson Blvd Offramp',
    type: 'highway',
    lat: 37.91454,
    lng: -122.3177,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W80_at_Carlson_Blvd_OFR.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv503i80carlsonblvdofframp/tv503i80carlsonblvdofframp.jpg',
    description: 'I-80 - Richmond'
  },
  {
    id: 'bk-4',
    name: 'I-80 : McBryde Avenue',
    type: 'highway',
    lat: 37.94906,
    lng: -122.326,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E80_at_McBryde.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvh34i80mcbrydeavenue/tvh34i80mcbrydeavenue.jpg',
    description: 'I-80 - San Pablo'
  },
  {
    id: 'bk-5',
    name: 'I-580 : Regatta Blvd',
    type: 'highway',
    lat: 37.92081,
    lng: -122.33357,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_at_Regatta_Bl.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv519i580regattablvd/tv519i580regattablvd.jpg',
    description: 'I-580 - Richmond'
  },
  {
    id: 'bk-6',
    name: 'I-580 : Cutting Blvd',
    type: 'highway',
    lat: 37.925115,
    lng: -122.362044,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_at_Cutting_Bl.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv521i580cuttingblvd/tv521i580cuttingblvd.jpg',
    description: 'I-580 - Richmond'
  },
  {
    id: 'bk-7',
    name: 'Richmond Bridge : Toll Plaza',
    type: 'highway',
    lat: 37.931835,
    lng: -122.401274,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E580_at_Toll_Plaza.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvr45i580attollplaza/tvr45i580attollplaza.jpg',
    description: 'I-580 Richmond Bridge'
  },
  {
    id: 'bk-8',
    name: 'Richmond Bridge : Upper Deck',
    type: 'highway',
    lat: 37.932998,
    lng: -122.412013,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_Upper_Deck_Pier_59.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvr01i580upperdeckpier59/tvr01i580upperdeckpier59.jpg',
    description: 'I-580 Richmond Bridge'
  }
];

// ============================================
// COMMUNITY CAMERAS - Non-Traffic Public Feeds
// Includes: Wildlife, Nature, Pets, Waterfront
// ============================================

const COMMUNITY_CAMERAS = [
  // ========== YOUTUBE LIVE STREAMS (using yt-dlp to extract HLS) ==========
  
  // SF Bay Bridge Live - 24/7
  {
    id: 'comm-0',
    name: 'SF-Oakland Bay Bridge LIVE',
    type: 'bridge',
    lat: 37.7983,
    lng: -122.3778,
    embedType: 'external',
    externalUrl: 'https://www.youtube.com/watch?v=CXYr04BWvmc',
    posterUrl: 'https://i.ytimg.com/vi/CXYr04BWvmc/maxresdefault.jpg',
    description: '24/7 Live Stream'
  },
  
  // SF Skyline & Golden Gate View
  {
    id: 'comm-1',
    name: 'SF Skyline & Golden Gate',
    type: 'landmark',
    lat: 37.8087,
    lng: -122.4098,
    embedType: 'external',
    externalUrl: 'https://www.youtube.com/watch?v=BSWhGNXxT9A',
    posterUrl: 'https://i.ytimg.com/vi/BSWhGNXxT9A/maxresdefault.jpg',
    description: 'Mersea Restaurant Waterfront'
  },
  
  // Pier 23 SF Bay
  {
    id: 'comm-2',
    name: 'Pier 23 San Francisco Bay',
    type: 'waterfront',
    lat: 37.8052,
    lng: -122.4005,
    embedType: 'external',
    externalUrl: 'https://www.youtube.com/watch?v=0aF8elLpiMo',
    posterUrl: 'https://i.ytimg.com/vi/0aF8elLpiMo/maxresdefault.jpg',
    description: 'Pier 23 Cafe Bay View'
  },
  
  // Pacifica Coast
  {
    id: 'comm-3',
    name: 'Mori Point Pacifica 4K',
    type: 'waterfront',
    lat: 37.6260,
    lng: -122.4938,
    embedType: 'external',
    externalUrl: 'https://www.youtube.com/watch?v=P79O4t4r6dU',
    posterUrl: 'https://i.ytimg.com/vi/P79O4t4r6dU/maxresdefault.jpg',
    description: 'Pacifica Coast 4K Live'
  },
  
  // Peregrine Falcon Nest Cam
  {
    id: 'comm-4',
    name: 'Peregrine Falcon Nest LIVE',
    type: 'wildlife',
    lat: 37.8723,
    lng: -122.2577,
    embedType: 'external',
    externalUrl: 'https://www.youtube.com/watch?v=yv2RtoIMNzA',
    posterUrl: 'https://i.ytimg.com/vi/yv2RtoIMNzA/maxresdefault.jpg',
    description: 'FalconCam Project'
  },
  
  // Anacapa Peregrine Falcon
  {
    id: 'comm-5',
    name: 'Anacapa Peregrine Falcon',
    type: 'wildlife',
    lat: 34.0132,
    lng: -119.4167,
    embedType: 'external',
    externalUrl: 'https://www.youtube.com/watch?v=YmZv8Pfwum4',
    posterUrl: 'https://i.ytimg.com/vi/YmZv8Pfwum4/maxresdefault.jpg',
    description: 'Explore.org Channel Islands'
  },
  
  // Monterey Bay Aquarium - Moon Jelly
  {
    id: 'comm-6',
    name: 'Monterey Bay - Moon Jellies',
    type: 'wildlife',
    lat: 36.6183,
    lng: -121.9018,
    embedType: 'external',
    externalUrl: 'https://www.youtube.com/watch?v=IeWhbCe2Krk',
    posterUrl: 'https://i.ytimg.com/vi/IeWhbCe2Krk/maxresdefault.jpg',
    description: 'Moon Jelly Cam 24/7'
  },
  
  // Monterey Bay Aquarium - Jelly Cam
  {
    id: 'comm-7',
    name: 'Monterey Bay - Jelly Cam',
    type: 'wildlife',
    lat: 36.6184,
    lng: -121.9017,
    embedType: 'external',
    externalUrl: 'https://www.youtube.com/watch?v=NUnJc82ptd4',
    posterUrl: 'https://i.ytimg.com/vi/NUnJc82ptd4/maxresdefault.jpg',
    description: 'Jelly Cam 24/7 Live'
  },
  
  // Monterey Bay Aquarium - Open Sea
  {
    id: 'comm-8',
    name: 'Monterey Bay - Open Sea',
    type: 'wildlife',
    lat: 36.6185,
    lng: -121.9016,
    embedType: 'external',
    externalUrl: 'https://www.youtube.com/watch?v=XUfvWYSNO-8',
    posterUrl: 'https://i.ytimg.com/vi/XUfvWYSNO-8/maxresdefault.jpg',
    description: 'Open Sea Cam Live'
  },
  
  // Monterey Bay Aquarium - Monterey Bay View
  {
    id: 'comm-9',
    name: 'Monterey Bay View',
    type: 'waterfront',
    lat: 36.6180,
    lng: -121.9020,
    embedType: 'external',
    externalUrl: 'https://www.youtube.com/watch?v=fVa6-zCBR7A',
    posterUrl: 'https://i.ytimg.com/vi/fVa6-zCBR7A/maxresdefault.jpg',
    description: 'Monterey Bay Cam 24/7'
  },
  
  // Monterey Bay Aquarium - Spider Crab
  {
    id: 'comm-10',
    name: 'Monterey Bay - Spider Crabs',
    type: 'wildlife',
    lat: 36.6186,
    lng: -121.9015,
    embedType: 'external',
    externalUrl: 'https://www.youtube.com/watch?v=dzmJXWmA2EM',
    posterUrl: 'https://i.ytimg.com/vi/dzmJXWmA2EM/maxresdefault.jpg',
    description: 'Into the Deep Live'
  },
  
  // Oakland Zoo - External
  {
    id: 'comm-11',
    name: 'Oakland Zoo - Animal Cams',
    type: 'wildlife',
    lat: 37.7486,
    lng: -122.1447,
    embedType: 'external',
    externalUrl: 'https://www.oaklandzoo.org/webcams',
    posterUrl: 'https://www.oaklandzoo.org/wp-content/uploads/2023/04/grizzly-cam-1.jpg',
    description: 'Bears, Condors & More!'
  },
  
  // Cal Falcons - UC Berkeley
  {
    id: 'comm-12',
    name: 'Cal Falcons - UC Berkeley',
    type: 'wildlife',
    lat: 37.8723,
    lng: -122.2580,
    embedType: 'external',
    externalUrl: 'https://calfalcons.berkeley.edu/webcams/',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Peregrine_falcon_%28Australia%29.JPG/1200px-Peregrine_falcon_%28Australia%29.JPG',
    description: 'Sather Tower Falcons'
  },
  
  // ========== HARBOR & SHIP CAMERAS ==========
  
  // Port of Stockton Ship Cam - AngelCam embed (ships from 55+ countries)
  {
    id: 'comm-13',
    name: 'Port of Stockton Ships',
    type: 'waterfront',
    lat: 37.9577,
    lng: -121.3258,
    embedType: 'angelcam',
    embedUrl: 'https://v.angelcam.com/iframe?v=4oxynd5kr8&autoplay=1',
    posterUrl: 'https://www.portofstockton.com/wp-content/uploads/2023/02/DSC_8310-scaled.jpg',
    description: 'Cargo Ships - 55+ Countries'
  },
  
  // Farallon Islands - California Academy of Sciences (YouTube)
  {
    id: 'comm-14',
    name: 'Farallon Islands Wildlife',
    type: 'wildlife',
    lat: 37.6983,
    lng: -123.0029,
    embedType: 'external',
    externalUrl: 'https://www.youtube.com/watch?v=fHb0eB9RUgA',
    posterUrl: 'https://i.ytimg.com/vi/fHb0eB9RUgA/maxresdefault.jpg',
    description: 'Seabirds & Marine Mammals'
  },
  
  // Trinidad Harbor - North Coast
  {
    id: 'comm-15',
    name: 'Trinidad Harbor',
    type: 'waterfront',
    lat: 41.0560,
    lng: -124.1432,
    embedType: 'external',
    externalUrl: 'https://www.webcamtaxi.com/en/usa/california/trinidad-harbor.html',
    posterUrl: 'https://www.webcamtaxi.com/images/webcams/us/california/trinidad-harbor-north-cam.jpg',
    description: 'North Coast Fishing Harbor'
  },
  
  // Santa Cruz Harbor - LiveShores
  {
    id: 'comm-16',
    name: 'Santa Cruz Harbor',
    type: 'waterfront',
    lat: 36.9641,
    lng: -122.0008,
    embedType: 'external',
    externalUrl: 'https://liveshores.com/home/california-webcams/santa-cruz-harbor-webcam/',
    posterUrl: 'https://liveshores.com/wp-content/uploads/2023/06/santa-cruz-harbor-webcam-1.jpg',
    description: 'Boats & Harbor Activity'
  }
];

// Region configurations
// =======================================
// ALBUQUERQUE, NEW MEXICO CAMERAS
// =======================================

const ALBUQUERQUE_CAMERAS = [
  // Burque Webcam - Live streamhoster embed (Airport area)
  {
    id: 'abq-0',
    name: 'Albuquerque Airport Area',
    type: 'city',
    lat: 35.084385,
    lng: -106.650421,
    embedType: 'streamhoster',
    embedUrl: 'https://c.streamhoster.com/embed/list/WXsB36/QmTA7Mjsq6e/ihwuQdPsAKv_1_5',
    posterUrl: 'https://burquewebcam.com/wp-content/uploads/2020/01/abq-webcam-poster.jpg',
    description: 'Albuquerque Airport & Highways'
  },
  
  // External links for ABQ webcams
  {
    id: 'abq-1',
    name: 'Balloon Fiesta Park',
    type: 'landmark',
    lat: 35.1989,
    lng: -106.5955,
    embedType: 'external',
    externalUrl: 'https://www.worldlivecamera.com/en/webcam/albuquerque-new-mexico-balloon-fiesta-park.html',
    posterUrl: 'https://www.balloonfiesta.com/wp-content/uploads/2023/07/balloon-fiesta.jpg',
    description: 'Home of International Balloon Fiesta'
  },
  {
    id: 'abq-2',
    name: 'NM Traffic Cameras',
    type: 'highway',
    lat: 35.0844,
    lng: -106.6504,
    embedType: 'external',
    externalUrl: 'https://nmroads.com/',
    posterUrl: 'https://dot.nm.gov/wp-content/uploads/2020/12/nm-dot-logo.png',
    description: 'I-25, I-40, Big I Interchange'
  },
  {
    id: 'abq-3',
    name: 'NWS Albuquerque Webcam',
    type: 'weather',
    lat: 35.0418,
    lng: -106.6177,
    embedType: 'external',
    externalUrl: 'https://www.weather.gov/abq/webcam',
    posterUrl: 'https://www.weather.gov/bundles/templating/images/header/header.png',
    description: 'National Weather Service - Updated every 5 min'
  },
  {
    id: 'abq-4',
    name: 'ABQ BioPark',
    type: 'wildlife',
    lat: 35.0963,
    lng: -106.6720,
    embedType: 'external',
    externalUrl: 'https://www.cabq.gov/artsculture/biopark',
    posterUrl: 'https://www.cabq.gov/artsculture/biopark/images/zoo-elephants.jpg',
    description: 'Zoo, Aquarium & Botanic Garden'
  },
  {
    id: 'abq-5',
    name: 'Sandia Peak Tramway',
    type: 'landmark',
    lat: 35.2103,
    lng: -106.4470,
    embedType: 'external',
    externalUrl: 'https://sandiapeak.com/tramway/tramway-info/',
    posterUrl: 'https://sandiapeak.com/wp-content/uploads/2020/01/tram-sunset.jpg',
    description: 'Aerial Tramway - 10,378ft Elevation'
  },
  {
    id: 'abq-6',
    name: 'KOB 4 Live',
    type: 'news',
    lat: 35.1089,
    lng: -106.6290,
    embedType: 'external',
    externalUrl: 'https://www.kob.com/live/',
    posterUrl: 'https://www.kob.com/wp-content/uploads/2022/03/kob-logo.png',
    description: 'Local News Live Stream'
  },
  {
    id: 'abq-7',
    name: 'Traffic Vision - ABQ',
    type: 'highway',
    lat: 35.0880,
    lng: -106.6270,
    embedType: 'external',
    externalUrl: 'https://trafficvision.live/?state=new-mexico',
    posterUrl: 'https://trafficvision.live/images/tv-logo.png',
    description: '280+ NM Traffic Cameras'
  }
];

// ============================================
// LOS ANGELES CAMERAS (Caltrans District 7)
// ============================================
const LA_CAMERAS = [
  {
    id: 'la-0',
    name: 'I-110 : Avenue 26 Off Ramp',
    type: 'highway',
    lat: 34.0837,
    lng: -118.2215,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-196.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i110196avenue26offramp/i110196avenue26offramp.jpg',
    description: 'Cypress Park'
  },
  {
    id: 'la-1',
    name: 'I-5 : Slauson Ave',
    type: 'highway',
    lat: 33.97857,
    lng: -118.12791,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-2.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i52slausonave/i52slausonave.jpg',
    description: 'Los Angeles'
  },
  {
    id: 'la-2',
    name: 'I-5 : South of I-10',
    type: 'highway',
    lat: 34.05367,
    lng: -118.21391,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-17.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i517southofi10/i517southofi10.jpg',
    description: 'Los Angeles'
  },
  {
    id: 'la-3',
    name: 'I-5 : Meadowdale',
    type: 'highway',
    lat: 34.08842,
    lng: -118.2369,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-25.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i525meadowdale/i525meadowdale.jpg',
    description: 'Elysian Park'
  },
  {
    id: 'la-4',
    name: 'I-5 : North of SR-2',
    type: 'highway',
    lat: 34.10472,
    lng: -118.25247,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-27.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i527northofsr2/i527northofsr2.jpg',
    description: 'Los Angeles'
  },
  {
    id: 'la-5',
    name: 'I-10 : McClure West',
    type: 'highway',
    lat: 34.0115,
    lng: -118.4962,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-101.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i10101mcclurewest/i10101mcclurewest.jpg',
    description: 'Santa Monica'
  },
  {
    id: 'la-6',
    name: 'I-10 : McClure East',
    type: 'highway',
    lat: 34.01136,
    lng: -118.49424,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-102.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i10102mcclureeast/i10102mcclureeast.jpg',
    description: 'Santa Monica'
  },
  {
    id: 'la-7',
    name: 'I-10 : Eastern Ave',
    type: 'highway',
    lat: 34.0608,
    lng: -118.175,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-134.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i10134easternave/i10134easternave.jpg',
    description: 'Alhambra'
  },
  {
    id: 'la-8',
    name: 'I-710 : South of I-10',
    type: 'highway',
    lat: 34.06071,
    lng: -118.16555,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-135.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i710135southofi10/i710135southofi10.jpg',
    description: 'Monterey Park'
  },
  {
    id: 'la-9',
    name: 'I-10 : Fremont Ave',
    type: 'highway',
    lat: 34.0689,
    lng: -118.15098,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-136.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i10136fremontave/i10136fremontave.jpg',
    description: 'Alhambra'
  },
  {
    id: 'la-10',
    name: 'SR-60 : Rosemead Blvd',
    type: 'highway',
    lat: 34.04107,
    lng: -118.06547,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-149.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr60149rosemeadblvd/sr60149rosemeadblvd.jpg',
    description: 'South El Monte'
  },
  {
    id: 'la-11',
    name: 'SR-60 : West of Santa Anita',
    type: 'highway',
    lat: 34.04083,
    lng: -118.05636,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-150.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr60150westofsantaanita/sr60150westofsantaanita.jpg',
    description: 'South El Monte'
  },
  {
    id: 'la-12',
    name: 'SR-213 : Summerland Ave',
    type: 'highway',
    lat: 33.74714,
    lng: -118.30942,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-221.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr213221summerlandave/sr213221summerlandave.jpg',
    description: 'San Pedro'
  },
  {
    id: 'la-13',
    name: 'SR-107 : Carson Blvd',
    type: 'highway',
    lat: 33.83135,
    lng: -118.35286,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-222.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr107222carsonblvd/sr107222carsonblvd.jpg',
    description: 'Torrance'
  },
  {
    id: 'la-14',
    name: 'SR-107 : Torrance Blvd',
    type: 'highway',
    lat: 33.83777,
    lng: -118.35391,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-223.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr107223torranceblvd/sr107223torranceblvd.jpg',
    description: 'Torrance'
  },
  {
    id: 'la-15',
    name: 'SR-1 : Hawthorne Blvd',
    type: 'highway',
    lat: 33.80499,
    lng: -118.35131,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-224.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1224hawthorneblvd/sr1224hawthorneblvd.jpg',
    description: 'Torrance'
  },
  {
    id: 'la-16',
    name: 'SR-1 : Aviation Blvd',
    type: 'highway',
    lat: 33.86254,
    lng: -118.39253,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-225.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1225aviationblvd/sr1225aviationblvd.jpg',
    description: 'Hermosa Beach'
  },
  {
    id: 'la-17',
    name: 'SR-1 : Manhattan Beach Blvd',
    type: 'highway',
    lat: 33.88751,
    lng: -118.39616,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-226.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1226manhattanbeachblvd/sr1226manhattanbeachblvd.jpg',
    description: 'Manhattan Beach'
  },
  {
    id: 'la-18',
    name: 'SR-1 : California Incline',
    type: 'highway',
    lat: 34.02016,
    lng: -118.50676,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-229.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1229californiaincline/sr1229californiaincline.jpg',
    description: 'Santa Monica'
  },
  {
    id: 'la-19',
    name: 'SR-91 : East of Avalon Blvd',
    type: 'highway',
    lat: 33.8738,
    lng: -118.2785,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-252.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr91252eastofavalonblvd/sr91252eastofavalonblvd.jpg',
    description: 'Stevenson Park'
  },
  {
    id: 'la-20',
    name: 'SR-91 : West of Central Ave',
    type: 'highway',
    lat: 33.8738,
    lng: -118.3093,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-253.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr91253westofcentralave/sr91253westofcentralave.jpg',
    description: 'CSUDH'
  },
  {
    id: 'la-21',
    name: 'SR-91 : Alameda St',
    type: 'highway',
    lat: 33.87386,
    lng: -118.21899,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-255.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr91255alamedast/sr91255alamedast.jpg',
    description: 'Compton'
  },
  {
    id: 'la-22',
    name: 'SR-91 : Paramount',
    type: 'highway',
    lat: 33.87578,
    lng: -118.16403,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-258.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr91258paramount/sr91258paramount.jpg',
    description: 'Long Beach'
  },
  {
    id: 'la-23',
    name: 'I-710 : South of PCH',
    type: 'highway',
    lat: 33.78878,
    lng: -118.20753,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-262.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i710262southofpch/i710262southofpch.jpg',
    description: 'Long Beach'
  },
  {
    id: 'la-24',
    name: 'I-710 : South of Willow Street',
    type: 'highway',
    lat: 33.7977,
    lng: -118.20671,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-263.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i710263southofwillowstreet/i710263southofwillowstreet.jpg',
    description: 'Long Beach'
  },
  {
    id: 'la-25',
    name: 'I-710 : North of Willow St',
    type: 'highway',
    lat: 33.80632,
    lng: -118.20699,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-264.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i710264northofwillowst/i710264northofwillowst.jpg',
    description: 'Long Beach'
  },
  {
    id: 'la-26',
    name: 'I-405 : I-605',
    type: 'highway',
    lat: 33.82523,
    lng: -118.21538,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-323.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i405323i605/i405323i605.jpg',
    description: 'Long Beach'
  },
  {
    id: 'la-27',
    name: 'I-405 : Palo Verde Ave',
    type: 'highway',
    lat: 33.79649,
    lng: -118.10694,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-324.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i405324paloverdeave/i405324paloverdeave.jpg',
    description: 'Long Beach'
  },
  {
    id: 'la-28',
    name: 'I-405 : Lakewood Blvd',
    type: 'highway',
    lat: 33.80638,
    lng: -118.14461,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-327.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i405327lakewoodblvd/i405327lakewoodblvd.jpg',
    description: 'Long Beach'
  },
  {
    id: 'la-29',
    name: 'I-405 : Atlantic Ave',
    type: 'highway',
    lat: 33.816,
    lng: -118.1866,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-330.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i405330atlanticave/i405330atlanticave.jpg',
    description: 'Carson'
  },
  {
    id: 'la-30',
    name: 'I-110 : 190th St',
    type: 'highway',
    lat: 33.86832,
    lng: -118.28524,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-396.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i110396190thst/i110396190thst.jpg',
    description: 'Gardena'
  },
  {
    id: 'la-31',
    name: 'SR-57 : I-10',
    type: 'highway',
    lat: 34.06369,
    lng: -117.80585,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-426.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr57426i10/sr57426i10.jpg',
    description: 'Pomona'
  },
  {
    id: 'la-32',
    name: 'I-605 : San Jose Creek',
    type: 'highway',
    lat: 34.03883,
    lng: -118.021,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-437.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i605437sanjosecreek/i605437sanjosecreek.jpg',
    description: 'Whittier'
  },
  {
    id: 'la-33',
    name: 'I-605 : Valley Blvd',
    type: 'highway',
    lat: 34.05315,
    lng: -118.00468,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-438.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i605438valleyblvd/i605438valleyblvd.jpg',
    description: 'La Puente'
  },
  {
    id: 'la-34',
    name: 'I-605 : North of I-10',
    type: 'highway',
    lat: 34.06717,
    lng: -118.00077,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-439.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i605439northofi10/i605439northofi10.jpg',
    description: 'Baldwin Park'
  },
  {
    id: 'la-35',
    name: 'I-605 : Lower Azusa Rd',
    type: 'highway',
    lat: 34.09153,
    lng: -117.99237,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-440.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i605440lowerazusard/i605440lowerazusard.jpg',
    description: 'Baldwin Park'
  },
  {
    id: 'la-36',
    name: 'I-210 : Marengo',
    type: 'highway',
    lat: 34.15136,
    lng: -118.14626,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-448.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i210448marengo/i210448marengo.jpg',
    description: 'Pasadena'
  },
  {
    id: 'la-37',
    name: 'I-210 : Lake Ave',
    type: 'highway',
    lat: 34.1515,
    lng: -118.13393,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-449.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i210449lakeave/i210449lakeave.jpg',
    description: 'Pasadena'
  },
  {
    id: 'la-38',
    name: 'I-210 : East of Allen Ave',
    type: 'highway',
    lat: 34.15217,
    lng: -118.11124,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-451.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i210451eastofallenave/i210451eastofallenave.jpg',
    description: 'Pasadena'
  },
  {
    id: 'la-39',
    name: 'I-210 : West of Altadena Dr',
    type: 'highway',
    lat: 34.15287,
    lng: -118.10054,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-452.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i210452westofaltadenadr/i210452westofaltadenadr.jpg',
    description: 'Pasadena'
  },
  // Hollywood/Downtown LA
  {
    id: 'la-40',
    name: 'US-101 : Hollywood Blvd',
    type: 'intersection',
    lat: 34.1017,
    lng: -118.3347,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-543.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/us101543hollywoodblvd/us101543hollywoodblvd.jpg',
    description: 'Hollywood'
  },
  {
    id: 'la-41',
    name: 'US-101 : Vine St',
    type: 'intersection',
    lat: 34.0998,
    lng: -118.3267,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-544.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/us101544vinest/us101544vinest.jpg',
    description: 'Hollywood'
  },
  {
    id: 'la-42',
    name: 'I-110 : Downtown LA',
    type: 'intersection',
    lat: 34.0522,
    lng: -118.2437,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-199.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i110199downtownla/i110199downtownla.jpg',
    description: 'Downtown Los Angeles'
  }
];

// ============================================
// SAN DIEGO CAMERAS (Caltrans District 11)
// ============================================
const SD_CAMERAS = [
  {
    id: 'sd-0',
    name: 'SR-163 : Friars Rd',
    type: 'highway',
    lat: 32.772126,
    lng: -117.160577,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C348_NB_163_at_North_Side_of_Friars_Rd_T.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c348sr163friarsneb/c348sr163friarsneb.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-1',
    name: 'SR-163 : South of I-8',
    type: 'highway',
    lat: 32.76076,
    lng: -117.16382,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C002_SB_163_JSO_Rte_8.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c002sr163justsouthofi8/c002sr163justsouthofi8.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-2',
    name: 'SR-163 : I-8',
    type: 'highway',
    lat: 32.7637,
    lng: -117.16281,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C003_NB_163_at_Rte_8.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c003sr163i8/c003sr163i8.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-3',
    name: 'I-8 : Hotel Circle',
    type: 'highway',
    lat: 32.76005,
    lng: -117.17079,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C005_EB_8_at_Hotel_Circle.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c005i8hotelcircle/c005i8hotelcircle.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-4',
    name: 'I-8 : East of Taylor',
    type: 'highway',
    lat: 32.75919,
    lng: -117.18028,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C006_EB_8_JEO_Taylor.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c006i8justeastoftaylor/c006i8justeastoftaylor.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-5',
    name: 'I-8 : Morena Blvd',
    type: 'highway',
    lat: 32.76002,
    lng: -117.1968,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C007_EB_8_at_Morena_Blvd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c007i8morenaboulevard/c007i8morenaboulevard.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-6',
    name: 'I-5 : South of I-8',
    type: 'highway',
    lat: 32.75589,
    lng: -117.20229,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C008_NB_5_JSO_Rte_8.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c008i5justsouthofi8/c008i5justsouthofi8.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-7',
    name: 'I-5 : North of Old Town',
    type: 'highway',
    lat: 32.74958,
    lng: -117.19542,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C009_NB_5_JNO_Old_Town.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c009i5justnorthofoldtown/c009i5justnorthofoldtown.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-8',
    name: 'I-5 : Old Town Ave',
    type: 'highway',
    lat: 32.74706,
    lng: -117.19329,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C010_SB_5_at_Old_Town_Ave.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c010i5oldtownavenue/c010i5oldtownavenue.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-9',
    name: 'SR-94 : East of I-5',
    type: 'highway',
    lat: 32.71329,
    lng: -117.14517,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C025_Rte_94_JEO_Rte_5.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c025sr94justeastofi5/c025sr94justeastofi5.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-10',
    name: 'SR-94 : East of I-15',
    type: 'highway',
    lat: 32.71725,
    lng: -117.11678,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C027_WB_94_JEO_Rte_15.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c027sr94justeastofi15/c027sr94justeastofi15.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-11',
    name: 'SR-94 : West of I-805',
    type: 'highway',
    lat: 32.71843,
    lng: -117.10505,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C028_EB_94_JWO_Rte_805.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c028sr94justwestofi805/c028sr94justwestofi805.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-12',
    name: 'I-805 : South of SR-163',
    type: 'highway',
    lat: 32.80825,
    lng: -117.1521,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C031_NB_805_JSO_Rte_163.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c031i805justsouthofsr163/c031i805justsouthofsr163.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-13',
    name: 'I-15 : SR-163 HOV',
    type: 'highway',
    lat: 32.860437,
    lng: -117.112228,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C037_NB_163_South_End_HOV.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c037nb15sr163southendhov/c037nb15sr163southendhov.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-14',
    name: 'I-15 : North of SR-163',
    type: 'highway',
    lat: 32.87068,
    lng: -117.10693,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C038_NB_15_JNO_SR_163.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c038nb15justnorthofsr163/c038nb15justnorthofsr163.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-15',
    name: 'I-15 : South of Miramar Way',
    type: 'highway',
    lat: 32.8805,
    lng: -117.10767,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C039_NB_15_JSO_Miramar_Way.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c039nb15justsouthofmiramarway/c039nb15justsouthofmiramarway.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-16',
    name: 'SR-56 : Ted Williams Pkwy',
    type: 'highway',
    lat: 32.96502,
    lng: -117.09391,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C045_NB_15_at_Ted_Williams_Pkwy.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c045sr56tedwilliamsparkway/c045sr56tedwilliamsparkway.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-17',
    name: 'I-805 : SR-56 Bypass',
    type: 'highway',
    lat: 32.90138,
    lng: -117.22048,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C046_NB_805_JSO_Sorrento_Valley_Blvd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c046i805jsosr56bypass/c046i805jsosr56bypass.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-18',
    name: 'I-805 : North of I-8',
    type: 'highway',
    lat: 32.77969,
    lng: -117.13724,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C058_NB_805_JNO_Rte_8.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c058i805justnorthofi8/c058i805justnorthofi8.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-19',
    name: 'SR-52 : I-15',
    type: 'highway',
    lat: 32.84217,
    lng: -117.12142,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C064_SB_15_at_Rte_52.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c064sr52i15/c064sr52i15.jpg',
    description: 'San Diego'
  },
  {
    id: 'sd-20',
    name: 'I-905 : Britannia',
    type: 'highway',
    lat: 32.56464,
    lng: -116.98003,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C097_WB_905_at_Britannia.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c097i905britanniatop/c097i905britanniatop.jpg',
    description: 'San Ysidro'
  },
  {
    id: 'sd-21',
    name: 'I-905 : La Media',
    type: 'highway',
    lat: 32.56386,
    lng: -116.96282,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C098_EB_905_at_La_Media_top.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c098eb905lamediat/c098eb905lamediat.jpg',
    description: 'San Ysidro'
  },
  {
    id: 'sd-22',
    name: 'I-905 : Airway',
    type: 'highway',
    lat: 32.56094,
    lng: -116.94437,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C099_WB_905_at_Airway_Bottom.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c099wb905airwaybottom/c099wb905airwaybottom.jpg',
    description: 'San Ysidro'
  },
  {
    id: 'sd-23',
    name: 'SR-52 : Regents Rd',
    type: 'highway',
    lat: 32.84149,
    lng: -117.2186,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C109_EB_52_at_Regents_Rd_UC.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c109sr52regentsroaduc/c109sr52regentsroaduc.jpg',
    description: 'La Jolla'
  },
  {
    id: 'sd-24',
    name: 'SR-52 : Genesee Ave',
    type: 'highway',
    lat: 32.84682,
    lng: -117.20588,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C110_EB_52_at_SB_Genesee_Ave.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c110sr52geneseeavenue/c110sr52geneseeavenue.jpg',
    description: 'La Jolla'
  },
  {
    id: 'sd-25',
    name: 'SR-125 : SR-52',
    type: 'highway',
    lat: 32.83458,
    lng: -117.00274,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C115_NB_125_at_Rte_52_Split.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c115sr125sr52/c115sr125sr52.jpg',
    description: 'Santee'
  },
  {
    id: 'sd-26',
    name: 'SR-67 : Bradley Ave',
    type: 'highway',
    lat: 32.81927,
    lng: -116.96014,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C121_NB_67_at_Bradley_Ave.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c121sr67bradleyavenue/c121sr67bradleyavenue.jpg',
    description: 'El Cajon'
  },
  {
    id: 'sd-27',
    name: 'SR-67 : South of SR-52',
    type: 'highway',
    lat: 32.82971,
    lng: -116.9623,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C122_SB_67_JSO_Rte_52.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c122sr67justsouthofsr52/c122sr67justsouthofsr52.jpg',
    description: 'El Cajon'
  },
  {
    id: 'sd-28',
    name: 'SR-67 : North of SR-52',
    type: 'highway',
    lat: 32.83665,
    lng: -116.96237,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C128_SB_67_JNO_Rte_52.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c128sr67justnorthofsr52/c128sr67justnorthofsr52.jpg',
    description: 'Santee'
  },
  {
    id: 'sd-29',
    name: 'SR-78 : Nordahl',
    type: 'highway',
    lat: 33.13236,
    lng: -117.12101,
    streamUrl: 'https://wzmedia.dot.ca.gov/D11/C131_WB_78_at_Nordahl.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c131sr78nordahl/c131sr78nordahl.jpg',
    description: 'San Marcos'
  }
];

// ============================================
// REFINERY CORRIDOR CAMERAS
// Richmond, Martinez, Benicia, Vallejo area
// Near Chevron, Shell, Valero, Phillips 66 refineries
// ============================================
const REFINERY_CORRIDOR_CAMERAS = [
  {
    id: 'ref-0',
    name: 'I-80 : Cummings Parkway Onramp',
    type: 'highway',
    lat: 38.04498,
    lng: -122.23892,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W80_at_Cummings_SKWY_OR.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvh39i80cummingsparkwayonramp/tvh39i80cummingsparkwayonramp.jpg',
    description: 'Crockett (C&H Sugar / Rodeo)'
  },
  {
    id: 'ref-1',
    name: 'I-80 : Carlson Blvd Offramp',
    type: 'highway',
    lat: 37.91454,
    lng: -122.3177,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W80_at_Carlson_Blvd_OFR.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv503i80carlsonblvdofframp/tv503i80carlsonblvdofframp.jpg',
    description: 'Richmond (near Chevron)'
  },
  {
    id: 'ref-2',
    name: 'I-580 : Regatta Blvd',
    type: 'highway',
    lat: 37.92081,
    lng: -122.33357,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_at_Regatta_Bl.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv519i580regattablvd/tv519i580regattablvd.jpg',
    description: 'Richmond (Point Isabel)'
  },
  {
    id: 'ref-3',
    name: 'SR-4 : I-680',
    type: 'highway',
    lat: 37.994702,
    lng: -122.069497,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N680_at_JCT_4.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv822sr4i680/tv822sr4i680.jpg',
    description: 'Martinez (near Shell)'
  },
  {
    id: 'ref-4',
    name: 'I-80 : East of Richmond Parkway',
    type: 'highway',
    lat: 37.991508,
    lng: -122.30829,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/ E80_EOF_Richmond_Pkwy.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvh35i80eastofrichmondparkway/tvh35i80eastofrichmondparkway.jpg',
    description: 'Pinole'
  },
  {
    id: 'ref-5',
    name: 'I-80 : SR-4',
    type: 'highway',
    lat: 38.016217,
    lng: -122.267992,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E80_at_Hwy_4_JCT.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv969i80sr4/tv969i80sr4.jpg',
    description: 'Hercules (near Phillips 66)'
  },
  {
    id: 'ref-6',
    name: 'I-80 : SR-29',
    type: 'highway',
    lat: 38.076304,
    lng: -122.232165,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W80_at_JCT_29.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv965i80sr29/tv965i80sr29.jpg',
    description: 'Vallejo'
  },
  {
    id: 'ref-7',
    name: 'I-80 : SR-37',
    type: 'highway',
    lat: 38.136169,
    lng: -122.221641,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E80_AT_JCT_37.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv938i80sr37/tv938i80sr37.jpg',
    description: 'Vallejo'
  },
  {
    id: 'ref-8',
    name: 'I-580 : Cutting Blvd',
    type: 'highway',
    lat: 37.925115,
    lng: -122.362044,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_at_Cutting_Bl.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv521i580cuttingblvd/tv521i580cuttingblvd.jpg',
    description: 'Richmond (Port Area)'
  },
  {
    id: 'ref-9',
    name: 'I-580 : Toll Plaza',
    type: 'bridge',
    lat: 37.931835,
    lng: -122.401274,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E580_at_Toll_Plaza.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvr45i580attollplaza/tvr45i580attollplaza.jpg',
    description: 'Richmond-San Rafael Bridge'
  },
  {
    id: 'ref-10',
    name: 'I-580 : Upper Deck Pier 59',
    type: 'bridge',
    lat: 37.932998,
    lng: -122.412013,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W580_Upper_Deck_Pier_59.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvr01i580upperdeckpier59/tvr01i580upperdeckpier59.jpg',
    description: 'Richmond-San Rafael Bridge'
  },
  {
    id: 'ref-11',
    name: 'I-680 : Benicia-Martinez Skyway',
    type: 'bridge',
    lat: 38.040283,
    lng: -122.119568,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N680_Benicia_Martinez_Skyway.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv792i680beniciamartinezskyway/tv792i680beniciamartinezskyway.jpg',
    description: 'Benicia (near Valero)'
  },
  {
    id: 'ref-12',
    name: 'I-780 : I-680 Split',
    type: 'highway',
    lat: 38.049966,
    lng: -122.138641,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/ E780_at_N680_Split.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv815i780i680split/tv815i780i680split.jpg',
    description: 'Benicia'
  },
  {
    id: 'ref-13',
    name: 'I-680 : South of Marshview Road',
    type: 'highway',
    lat: 38.14468,
    lng: -122.10938,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N680_JSO_Marshview_Rd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv808i680justsouthofmarshviewroad/tv808i680justsouthofmarshviewroad.jpg',
    description: 'Benicia'
  },
  {
    id: 'ref-14',
    name: 'I-80 : West of Georgia Street',
    type: 'highway',
    lat: 38.09791,
    lng: -122.22959,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/E80_JWO_Georgia_St.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv968i80justwestofgeorgiastreet/tv968i80justwestofgeorgiastreet.jpg',
    description: 'Vallejo'
  },
  {
    id: 'ref-15',
    name: 'I-680 : Sewage Plant Rd',
    type: 'highway',
    lat: 38.01929,
    lng: -122.0966,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/N680_at_Sewage_Plant_Rd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv798i680atsewageplantrd/tv798i680atsewageplantrd.jpg',
    description: 'Martinez (near Shell Refinery)'
  },
  {
    id: 'ref-16',
    name: 'SR-37 : East of JCT-29',
    type: 'highway',
    lat: 38.1417,
    lng: -122.24079,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W37_EOF_JCT_29.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv131sr37w37eofjct29/tv131sr37w37eofjct29.jpg',
    description: 'Vallejo Wetlands'
  },
  {
    id: 'ref-17',
    name: 'SR-37 : at JCT-80',
    type: 'highway',
    lat: 38.14064,
    lng: -122.22063,
    streamUrl: 'https://wzmedia.dot.ca.gov/D4/W37_at_JCT_80.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv133sr37w37atjct80/tv133sr37w37atjct80.jpg',
    description: 'Vallejo'
  }
];

// ============================================
// PORTLAND OREGON CAMERAS (ODOT TripCheck)
// ============================================
const PORTLAND_CAMERAS = [
  {
    id: 'pdx-0',
    name: 'I-205 at Mill Plain (WA)',
    type: 'highway',
    lat: 45.62119,
    lng: -122.55998,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/I-205_Mill%20Plain_pid761.jpg',
    description: 'I-205 Vancouver'
  },
  {
    id: 'pdx-1',
    name: 'I-205 at 92nd',
    type: 'highway',
    lat: 45.46449,
    lng: -122.56808,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/i20592nd_pid532.jpg',
    description: 'I-205 Portland'
  },
  {
    id: 'pdx-2',
    name: 'I-205 at Airport Way',
    type: 'highway',
    lat: 45.57143,
    lng: -122.54986,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/i205arprt_pid533.jpg',
    description: 'I-205 Portland'
  },
  {
    id: 'pdx-3',
    name: 'I-205 at Foster',
    type: 'highway',
    lat: 45.47928,
    lng: -122.56554,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/i205fstr_pid535.jpg',
    description: 'I-205 Portland'
  },
  {
    id: 'pdx-4',
    name: 'I-205 at Government Island',
    type: 'highway',
    lat: 45.58449,
    lng: -122.5433,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/i205govt_pid537.jpg',
    description: 'I-205 Portland'
  },
  {
    id: 'pdx-5',
    name: 'I-205 at Powell',
    type: 'highway',
    lat: 45.49769,
    lng: -122.56558,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/i205powl_pid497.jpg',
    description: 'I-205 Portland'
  },
  {
    id: 'pdx-6',
    name: 'I-205 at Stark',
    type: 'highway',
    lat: 45.5182,
    lng: -122.56474,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/i205strk_pid543.jpg',
    description: 'I-205 Portland'
  },
  {
    id: 'pdx-7',
    name: 'I-405 at Everett',
    type: 'highway',
    lat: 45.52742,
    lng: -122.68711,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/i405everett_pid545.jpg',
    description: 'I-405 Downtown'
  },
  {
    id: 'pdx-8',
    name: 'I-405 at Fremont Bridge',
    type: 'bridge',
    lat: 45.53636,
    lng: -122.68525,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/I-405%20at%20Fremont%20Top_pid4795.jpg',
    description: 'Fremont Bridge Top'
  },
  {
    id: 'pdx-9',
    name: 'I-405 at SW Alder',
    type: 'highway',
    lat: 45.52175,
    lng: -122.68541,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/I-405%20at%20SW%20Alder%20NB_pid4797.jpg',
    description: 'I-405 Downtown'
  },
  {
    id: 'pdx-10',
    name: 'I-5 at Broadway',
    type: 'highway',
    lat: 45.53686,
    lng: -122.66814,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/I-5%20at%20Broadway%20N_pid4737.jpg',
    description: 'I-5 Downtown'
  },
  {
    id: 'pdx-11',
    name: 'I-5 at Capitol',
    type: 'highway',
    lat: 45.4538,
    lng: -122.71666,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/i5capitol_pid556.jpg',
    description: 'I-5 Tigard'
  },
  {
    id: 'pdx-12',
    name: 'I-5 at Columbia',
    type: 'highway',
    lat: 45.58639,
    lng: -122.68044,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/i5columbia_pid558.jpg',
    description: 'I-5 North Portland'
  },
  {
    id: 'pdx-13',
    name: 'I-5 at Fremont',
    type: 'highway',
    lat: 45.54723,
    lng: -122.67882,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/i5fremont_pid560.jpg',
    description: 'I-5 Lloyd District'
  },
  {
    id: 'pdx-14',
    name: 'I-5 at Interstate Bridge NB',
    type: 'bridge',
    lat: 45.6128,
    lng: -122.6782,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/I-5%20Bridge%20NB%20S.End_pid4670.jpg',
    description: 'Columbia River'
  },
  {
    id: 'pdx-15',
    name: 'I-5 at Interstate Bridge SB',
    type: 'bridge',
    lat: 45.61396,
    lng: -122.67783,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/I-5%20Bridge%20SB%20S.End_pid4672.jpg',
    description: 'Columbia River'
  },
  {
    id: 'pdx-16',
    name: 'I-5 at Iowa',
    type: 'highway',
    lat: 45.48323,
    lng: -122.67886,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/I-5%20at%20Iowa%20VMS_pid4801.jpg',
    description: 'I-5 Sellwood'
  },
  {
    id: 'pdx-17',
    name: 'I-5 at Kerby',
    type: 'highway',
    lat: 45.54396,
    lng: -122.67537,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/I-5%20at%20Kerby_pid4730.jpg',
    description: 'I-5 Rose Quarter'
  },
  {
    id: 'pdx-18',
    name: 'I-5 at Marquam Bridge (Upper)',
    type: 'bridge',
    lat: 45.5092,
    lng: -122.66726,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/I-5%20at%20Marquam%20Bridge%20%28Upper%20Deck%20East%29_pid4744.jpg',
    description: 'I-5 / I-84 Split'
  },
  {
    id: 'pdx-19',
    name: 'I-5 at Mill Plain (WA)',
    type: 'highway',
    lat: 45.63152,
    lng: -122.66535,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/I-5_Millplain_pid771.jpg',
    description: 'I-5 Vancouver'
  },
  {
    id: 'pdx-20',
    name: 'I-84 at 33rd',
    type: 'highway',
    lat: 45.5257,
    lng: -122.6291,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/i8433rd_pid495.jpg',
    description: 'I-84 Hollywood'
  },
  {
    id: 'pdx-21',
    name: 'I-84 at 67th',
    type: 'highway',
    lat: 45.53367,
    lng: -122.59443,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/I-84%20at%2067th%20W_pid4740.jpg',
    description: 'I-84 Montavilla'
  },
  {
    id: 'pdx-22',
    name: 'I-84 at 102nd',
    type: 'highway',
    lat: 45.54239,
    lng: -122.55688,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/i84102nd_pid500.jpg',
    description: 'I-84 Gateway'
  },
  {
    id: 'pdx-23',
    name: 'I-84 at 122nd',
    type: 'highway',
    lat: 45.54689,
    lng: -122.53821,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/I-84%20at%20122nd%20WB_pid4578.jpg',
    description: 'I-84 Parkrose'
  },
  {
    id: 'pdx-24',
    name: 'I-84 at 181st',
    type: 'highway',
    lat: 45.54217,
    lng: -122.47531,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/i84181st_pid501.jpg',
    description: 'I-84 Gresham'
  },
  {
    id: 'pdx-25',
    name: 'I-84 at 238th',
    type: 'highway',
    lat: 45.53952,
    lng: -122.41853,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/I-84%20at%20238th%20Dr_pid4787.jpg',
    description: 'I-84 Wood Village'
  },
  {
    id: 'pdx-26',
    name: 'US-26 at Sylvan',
    type: 'highway',
    lat: 45.51137,
    lng: -122.72478,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/u26sylvan_pid522.jpg',
    description: 'US-26 West Hills'
  },
  {
    id: 'pdx-27',
    name: 'US-26 at Vista Ridge Tunnel (East)',
    type: 'tunnel',
    lat: 45.51583,
    lng: -122.69554,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/US26%20WB%20at%20Vista%20Ridge%20Tunnel%20%28East%20End%29_pid4910.jpg',
    description: 'US-26 Downtown'
  },
  {
    id: 'pdx-28',
    name: 'US-26 at Vista Ridge Tunnel (West)',
    type: 'tunnel',
    lat: 45.51618,
    lng: -122.69816,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/US26%20WB%20%40%20Vista%20Ridge%20Tunnel%20%28West%20End%29_pid4912.jpg',
    description: 'US-26 Goose Hollow'
  },
  {
    id: 'pdx-29',
    name: 'US-26 at Murray',
    type: 'highway',
    lat: 45.52164,
    lng: -122.81563,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/NW%20Murray%20%40%20US26%20EB_pid4746.jpg',
    description: 'US-26 Beaverton'
  },
  {
    id: 'pdx-30',
    name: 'OR-217 at OR-99W',
    type: 'highway',
    lat: 45.43486,
    lng: -122.76224,
    embedType: 'odot',
    posterUrl: 'https://tripcheck.com/RoadCams/cams/OR217%20at%20OR99W%20SB_pid4738.jpg',
    description: 'OR-217 Tigard'
  }
];

// ============================================
// LAS VEGAS PUBLIC CAMERA DATA (Nevada DOT)
// ============================================
const LASVEGAS_CAMERAS = [
  {
    id: 'lv-0',
    name: 'I-15 North Las Vegas',
    type: 'highway',
    lat: 36.28,
    lng: -115.1475,
    streamUrl: 'https://d1wse2.its.nv.gov:443/vegasxcd02/4f07c2a4-2a1d-4f50-b25b-d482e2535e74_lvflirxcd03_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4697',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-1',
    name: 'I-15 @ Craig Rd',
    type: 'highway',
    lat: 36.26,
    lng: -115.147,
    streamUrl: 'https://d1wse2.its.nv.gov:443/vegasxcd02/e994f4b0-edd9-48d6-8dfd-8379ab4f5091_lvflirxcd03_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4698',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-2',
    name: 'I-15 @ Cheyenne Ave',
    type: 'highway',
    lat: 36.24,
    lng: -115.1465,
    streamUrl: 'https://d1wse2.its.nv.gov:443/vegasxcd02/333a58ca-72ea-4ca8-a641-b9bb0579b4ed_lvflirxcd03_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4699',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-3',
    name: 'I-15 @ Lake Mead Blvd',
    type: 'highway',
    lat: 36.22,
    lng: -115.146,
    streamUrl: 'https://d1wse2.its.nv.gov:443/vegasxcd02/6dc51cf7-33ad-454d-b129-b6043b4fc1f1_lvflirxcd03_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4700',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-4',
    name: 'I-15 @ Charleston Blvd',
    type: 'highway',
    lat: 36.20,
    lng: -115.1455,
    streamUrl: 'https://d1wse2.its.nv.gov:443/vegasxcd02/3d995f6b-442b-4fd0-a2b1-5c08245dc063_lvflirxcd03_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4701',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-5',
    name: 'I-15 @ Sahara Ave',
    type: 'highway',
    lat: 36.18,
    lng: -115.143,
    streamUrl: 'https://d1wse3.its.nv.gov:443/vegasxcd03/3bd493c4-4dc4-49f1-9238-a1753f23829b_lvflirxcd04_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4702',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-6',
    name: 'I-15 @ Spring Mountain',
    type: 'highway',
    lat: 36.16,
    lng: -115.1425,
    streamUrl: 'https://d1wse2.its.nv.gov:443/vegasxcd02/d30da79c-c940-4369-8b3b-3cb086aaec28_lvflirxcd03_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4703',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-7',
    name: 'I-15 @ Flamingo Rd',
    type: 'highway',
    lat: 36.14,
    lng: -115.139,
    streamUrl: 'https://d1wse2.its.nv.gov:443/vegasxcd02/25c08391-533b-4170-bf98-c3790b584ce5_lvflirxcd03_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4704',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-8',
    name: 'I-15 @ Tropicana Ave',
    type: 'highway',
    lat: 36.12,
    lng: -115.138,
    streamUrl: 'https://d1wse2.its.nv.gov:443/vegasxcd02/5bb49f4e-e43c-439c-9a7d-b9d6da231aae_lvflirxcd03_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4705',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-9',
    name: 'I-15 @ Russell Rd',
    type: 'highway',
    lat: 36.10,
    lng: -115.137,
    streamUrl: 'https://d1wse2.its.nv.gov:443/vegasxcd02/cd6bb3a6-cd11-49ce-8f6e-cfec36f42949_lvflirxcd03_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4706',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-10',
    name: 'I-15 @ Blue Diamond',
    type: 'highway',
    lat: 36.08,
    lng: -115.136,
    streamUrl: 'https://d1wse2.its.nv.gov:443/vegasxcd02/9fda0bf9-821f-494e-a3c1-5ecf55a2ead4_lvflirxcd03_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4707',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-11',
    name: 'I-15 South Henderson',
    type: 'highway',
    lat: 36.06,
    lng: -115.135,
    streamUrl: 'https://d1wse2.its.nv.gov:443/vegasxcd02/c07a5c3f-1033-4d97-a98b-5898c42269f8_lvflirxcd03_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4708',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-12',
    name: 'I-215 @ Summerlin',
    type: 'highway',
    lat: 36.23,
    lng: -115.20,
    streamUrl: 'https://d1wse3.its.nv.gov:443/vegasxcd03/895047b2-47a9-4aac-99a7-fb8dcbbe9b3c_lvflirxcd03_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4709',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-13',
    name: 'I-215 @ Town Center',
    type: 'highway',
    lat: 36.21,
    lng: -115.22,
    streamUrl: 'https://d1wse4.its.nv.gov:443/vegasxcd04/9fc95325-03e4-4e54-bc8e-0e794c13ab89_lvflirxcd04_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4710',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-14',
    name: 'I-215 @ Desert Inn',
    type: 'highway',
    lat: 36.18,
    lng: -115.24,
    streamUrl: 'https://d1wse3.its.nv.gov:443/vegasxcd03/a115bf1c-8235-4788-98e6-d5c96bb7ef37_lvflirxcd03_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4711',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-15',
    name: 'I-215 @ Durango',
    type: 'highway',
    lat: 36.15,
    lng: -115.25,
    streamUrl: 'https://d1wse4.its.nv.gov:443/vegasxcd04/5aabf0a8-6136-455d-ae6f-bc35c2b94886_lvflirxcd04_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4712',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-16',
    name: 'I-215 @ Decatur',
    type: 'highway',
    lat: 36.12,
    lng: -115.24,
    streamUrl: 'https://d1wse3.its.nv.gov:443/vegasxcd03/09d284b6-5490-4d7c-83af-2084f90d20cf_lvflirxcd04_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4713',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-17',
    name: 'I-215 @ Rainbow',
    type: 'highway',
    lat: 36.09,
    lng: -115.22,
    streamUrl: 'https://d1wse3.its.nv.gov:443/vegasxcd03/21925814-6a7e-470c-8809-9d86da4f6c88_lvflirxcd04_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4714',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-18',
    name: 'I-215 @ Pecos',
    type: 'highway',
    lat: 36.07,
    lng: -115.19,
    streamUrl: 'https://d1wse3.its.nv.gov:443/vegasxcd03/b65c504a-2ae1-429d-ade7-ffbe6d7e349e_lvflirxcd04_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4715',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-19',
    name: 'I-215 @ Eastern Ave',
    type: 'highway',
    lat: 36.06,
    lng: -115.16,
    streamUrl: 'https://d1wse2.its.nv.gov:443/vegasxcd02/fb844f66-c558-458d-b2e2-3f538d469b5b_lvflirxcd03_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4716',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-20',
    name: 'US-95 @ Rancho Dr',
    type: 'highway',
    lat: 36.19,
    lng: -115.17,
    streamUrl: 'https://d1wse5.its.nv.gov:443/vegasxcd05/cb07c808-1d23-4e07-ad95-a00257fb6cb5_lvflirxcd07_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4717',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-21',
    name: 'US-95 @ Decatur Blvd',
    type: 'highway',
    lat: 36.17,
    lng: -115.16,
    streamUrl: 'https://d1wse5.its.nv.gov:443/vegasxcd05/e664c903-c043-4c71-8e79-0e642f42819b_lvflirxcd07_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4718',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-22',
    name: 'US-95 @ Valley View',
    type: 'highway',
    lat: 36.15,
    lng: -115.15,
    streamUrl: 'https://d1wse2.its.nv.gov:443/vegasxcd02/e323ca27-fd8d-40e6-9c9a-8ef6bd5e46cb_lvflirxcd02_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4719',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-23',
    name: 'US-95 @ Jones Blvd',
    type: 'highway',
    lat: 36.21,
    lng: -115.19,
    streamUrl: 'https://d1wse4.its.nv.gov:443/vegasxcd04/3b5f3691-a6cb-4152-9585-f4ed49a84f55_lvflirxcd06_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4720',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-24',
    name: 'Las Vegas Blvd @ Convention',
    type: 'landmark',
    lat: 36.1699,
    lng: -115.1398,
    streamUrl: 'https://d1wse4.its.nv.gov:443/vegasxcd04/712df297-3589-4497-98e9-11ed822c705a_lvflirxcd04_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4721',
    description: 'The Strip'
  },
  {
    id: 'lv-25',
    name: 'Las Vegas Blvd @ Flamingo',
    type: 'landmark',
    lat: 36.1161,
    lng: -115.1725,
    streamUrl: 'https://d1wse4.its.nv.gov:443/vegasxcd04/c56d1888-9f30-486b-8cde-406386c86ee5_lvflirxcd06_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4722',
    description: 'The Strip'
  },
  {
    id: 'lv-26',
    name: 'Las Vegas Blvd @ Tropicana',
    type: 'landmark',
    lat: 36.1025,
    lng: -115.1723,
    streamUrl: 'https://d1wse4.its.nv.gov:443/vegasxcd04/72f01bc4-e071-47c6-b6b2-58cb394a9d73_lvflirxcd06_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4723',
    description: 'The Strip'
  },
  {
    id: 'lv-27',
    name: 'Fremont St Downtown',
    type: 'landmark',
    lat: 36.1701,
    lng: -115.1421,
    streamUrl: 'https://d1wse3.its.nv.gov:443/vegasxcd03/98f3e8b8-0e07-4de7-b3d6-fffe12f631c7_lvflirxcd04_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4724',
    description: 'Downtown Las Vegas'
  },
  {
    id: 'lv-28',
    name: 'I-515 @ Boulder Hwy',
    type: 'highway',
    lat: 36.11,
    lng: -115.08,
    streamUrl: 'https://d1wse3.its.nv.gov:443/vegasxcd03/c4b767ba-17f5-4d83-bb22-9a5b3f9d25bf_lvflirxcd04_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4725',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-29',
    name: 'I-515 @ Russell Rd',
    type: 'highway',
    lat: 36.09,
    lng: -115.07,
    streamUrl: 'https://d1wse3.its.nv.gov:443/vegasxcd03/11ddce1c-410b-4c8a-ae35-d545a9239ce9_lvflirxcd04_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4726',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-30',
    name: 'US-95 @ Summerlin Pkwy',
    type: 'highway',
    lat: 36.21,
    lng: -115.21,
    streamUrl: 'https://d1wse2.its.nv.gov:443/vegasxcd02/0a3ab6be-cb7e-4e18-babd-c1f7a6df2a4a_lvflirxcd03_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4727',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-31',
    name: 'US-95 @ Ann Rd',
    type: 'highway',
    lat: 36.25,
    lng: -115.23,
    streamUrl: 'https://d1wse5.its.nv.gov:443/vegasxcd05/bea9280d-145c-4a34-88d0-492bf6cee834_lvflirxcd07_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4728',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-32',
    name: 'I-15 @ Spaghetti Bowl',
    type: 'interchange',
    lat: 36.1765,
    lng: -115.1355,
    streamUrl: 'https://d1wse5.its.nv.gov:443/vegasxcd05/5a159a4a-84db-4c1d-af0c-f9026ad9d777_lvflirxcd07_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4729',
    description: 'Major Interchange'
  },
  {
    id: 'lv-33',
    name: 'I-15 @ MLK Blvd',
    type: 'highway',
    lat: 36.172,
    lng: -115.145,
    streamUrl: 'https://d1wse3.its.nv.gov:443/vegasxcd03/6ed97279-100f-4c58-b390-aab8a32761b4_lvflirxcd04_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4730',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-34',
    name: 'I-215 @ Airport Connector',
    type: 'highway',
    lat: 36.085,
    lng: -115.145,
    streamUrl: 'https://d1wse4.its.nv.gov:443/vegasxcd04/70da75ca-4e31-4d6c-b2e0-2a6973160cad_lvflirxcd04_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4731',
    description: 'Nevada DOT'
  },
  {
    id: 'lv-35',
    name: 'Paradise Rd @ Convention',
    type: 'highway',
    lat: 36.131,
    lng: -115.152,
    streamUrl: 'https://d1wse3.its.nv.gov:443/vegasxcd03/03bd5f64-6641-4e10-9bb3-a21bf919a1bc_lvflirxcd03_public.stream/playlist.m3u8',
    posterUrl: 'https://www.nvroads.com/map/Cctv/4732',
    description: 'Nevada DOT'
  }
];

// ============================================
// BEVERLY HILLS / WESTSIDE LA CAMERAS (Caltrans D7)
// ============================================
const BEVERLYHILLS_CAMERAS = [
  {
    id: 'bh-0',
    name: 'I-10 : McClure East (Santa Monica)',
    type: 'highway',
    lat: 34.01136,
    lng: -118.49424,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-102.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i10102mcclureeast/i10102mcclureeast.jpg',
    description: 'Santa Monica Freeway'
  },
  {
    id: 'bh-1',
    name: 'I-10 : McClure West (Santa Monica)',
    type: 'highway',
    lat: 34.0115,
    lng: -118.4962,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-101.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i10101mcclurewest/i10101mcclurewest.jpg',
    description: 'Santa Monica Freeway'
  },
  {
    id: 'bh-2',
    name: 'I-10 : 20th St (Santa Monica)',
    type: 'highway',
    lat: 34.023,
    lng: -118.4748,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-104.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i1010420thst/i1010420thst.jpg',
    description: 'Santa Monica Freeway'
  },
  {
    id: 'bh-3',
    name: 'I-10 : Bundy Dr (Brentwood)',
    type: 'highway',
    lat: 34.0283,
    lng: -118.4488,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-106.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i10106bundydr/i10106bundydr.jpg',
    description: 'Near Brentwood'
  },
  {
    id: 'bh-4',
    name: 'I-10 : Centinela Ave',
    type: 'highway',
    lat: 34.0278,
    lng: -118.4549,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-95.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i1095centinelaaveonramp/i1095centinelaaveonramp.jpg',
    description: 'Mar Vista'
  },
  {
    id: 'bh-5',
    name: 'I-10 : Overland Ave (Culver City)',
    type: 'highway',
    lat: 34.0296,
    lng: -118.4146,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-81.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i1081overlandaveonramp/i1081overlandaveonramp.jpg',
    description: 'Culver City'
  },
  {
    id: 'bh-6',
    name: 'I-10 : Crenshaw Blvd (Mid-City)',
    type: 'highway',
    lat: 34.0351,
    lng: -118.335,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-117.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i10117crenshawblvd/i10117crenshawblvd.jpg',
    description: 'Mid-City'
  },
  {
    id: 'bh-7',
    name: 'I-10 : Western Ave (Koreatown)',
    type: 'highway',
    lat: 34.0366,
    lng: -118.3086,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-120.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i10120westernavenue/i10120westernavenue.jpg',
    description: 'Koreatown'
  },
  {
    id: 'bh-8',
    name: 'I-405 : Ventura Blvd (Sherman Oaks)',
    type: 'highway',
    lat: 34.15575,
    lng: -118.46895,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-675.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i405675venturablvd/i405675venturablvd.jpg',
    description: 'Sepulveda Pass'
  },
  {
    id: 'bh-9',
    name: 'I-405 : North of US-101 (Sepulveda)',
    type: 'highway',
    lat: 34.16509,
    lng: -118.46998,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-676.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i405676northofus101/i405676northofus101.jpg',
    description: 'Sepulveda Pass'
  },
  {
    id: 'bh-10',
    name: 'I-405 : Burbank Blvd (Van Nuys)',
    type: 'highway',
    lat: 34.17225,
    lng: -118.46833,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-677.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i405677northofburbankblvd/i405677northofburbankblvd.jpg',
    description: 'San Fernando Valley'
  },
  {
    id: 'bh-11',
    name: 'US-101 : Normandie Ave (Hollywood)',
    type: 'highway',
    lat: 34.08563,
    lng: -118.30037,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-604.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/us101604northofnormandieave/us101604northofnormandieave.jpg',
    description: 'Hollywood Freeway'
  },
  {
    id: 'bh-12',
    name: 'US-101 : Santa Monica Blvd',
    type: 'highway',
    lat: 34.09105,
    lng: -118.30639,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-605.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/us101605santamonica/us101605santamonica.jpg',
    description: 'Hollywood Freeway'
  },
  {
    id: 'bh-13',
    name: 'US-101 : Hollywood Blvd',
    type: 'landmark',
    lat: 34.1016,
    lng: -118.3164,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-607.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/us101607hollywoodblvd/us101607hollywoodblvd.jpg',
    description: 'Hollywood'
  },
  {
    id: 'bh-14',
    name: 'US-101 : Pilgrimage Bridge',
    type: 'highway',
    lat: 34.11441,
    lng: -118.33649,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-611.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/us101611pilgrimagebridge/us101611pilgrimagebridge.jpg',
    description: 'Cahuenga Pass'
  },
  {
    id: 'bh-15',
    name: 'US-101 : Universal City',
    type: 'landmark',
    lat: 34.13397,
    lng: -118.35222,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-615.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/us101615universitycenterdr/us101615universitycenterdr.jpg',
    description: 'Universal Studios'
  },
  {
    id: 'bh-16',
    name: 'US-101 : Lankershim Blvd',
    type: 'highway',
    lat: 34.13957,
    lng: -118.3657,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-616.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/us101616lankershimblvd/us101616lankershimblvd.jpg',
    description: 'Studio City'
  },
  {
    id: 'bh-17',
    name: 'US-101 : Moorpark St (Studio City)',
    type: 'highway',
    lat: 34.14993,
    lng: -118.37423,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-618.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/us101618moorparkst/us101618moorparkst.jpg',
    description: 'Studio City'
  },
  {
    id: 'bh-18',
    name: 'US-101 : SR-170 / Tujunga',
    type: 'interchange',
    lat: 34.1561,
    lng: -118.3791,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-619.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/us101619sr170tujunga/us101619sr170tujunga.jpg',
    description: 'Hollywood Freeway'
  },
  {
    id: 'bh-19',
    name: 'US-101 : Hazeltine (Encino)',
    type: 'highway',
    lat: 34.1554,
    lng: -118.4398,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-625.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/us101625hazeltine/us101625hazeltine.jpg',
    description: 'Ventura Freeway'
  }
];

// ============================================
// MALIBU / PACIFIC COAST HWY CAMERAS (Caltrans D7)
// ============================================
// ============================================
// SNOW / DONNER PASS / TAHOE (Caltrans District 3)
// ============================================
const SNOW_CAMERAS = [
  { id: 'snow-0', name: 'Hwy 50 at Ski Run', type: 'highway', lat: 38.948564, lng: -119.95724, streamUrl: 'https://wzmedia.dot.ca.gov/D3/50_Ski_Run_Blvd_ED50_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy50atskirun/hwy50atskirun.jpg', description: 'South Lake Tahoe' },
  { id: 'snow-1', name: 'Hwy 50 at Hwy 89', type: 'highway', lat: 38.913277, lng: -120.00461, streamUrl: 'https://wzmedia.dot.ca.gov/D3/50_JCT89N_ED50_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy50athwy89/hwy50athwy89.jpg', description: 'South Lake Tahoe' },
  { id: 'snow-2', name: 'Hwy 50 at Pioneer Trail', type: 'highway', lat: 38.85815, lng: -120.01184, streamUrl: 'https://wzmedia.dot.ca.gov/D3/50_Pioneer_Trail_ED50_EB_1.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/pioneertrailed50eb1/pioneertrailed50eb1.jpg', description: 'South Lake Tahoe' },
  { id: 'snow-3', name: 'Hwy 80 at Floriston', type: 'highway', lat: 39.395554, lng: -120.023839, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Floriston_Way_NEV80_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atfloriston/hwy80atfloriston.jpg', description: 'Near NV Border' },
  { id: 'snow-4', name: 'Hwy 50 at Echo Summit', type: 'highway', lat: 38.81321, lng: -120.02928, streamUrl: 'https://wzmedia.dot.ca.gov/D3/50_Echo_Summit_ED50_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy50atechosummit/hwy50atechosummit.jpg', description: 'Echo Summit 7,382 ft' },
  { id: 'snow-5', name: 'Hwy 267 at Brockway Summit', type: 'highway', lat: 39.26079, lng: -120.071841, streamUrl: 'https://wzmedia.dot.ca.gov/D3/267_Brockway_Summit_PLA267_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy267atbrockwaysummit/hwy267atbrockwaysummit.jpg', description: 'Tahoe Vista' },
  { id: 'snow-6', name: 'Hwy 28 at Dollar Point', type: 'highway', lat: 39.19375, lng: -120.10347, streamUrl: 'https://wzmedia.dot.ca.gov/D3/28_Dollar_Point_PLA28_WB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy28atdollar/hwy28atdollar.jpg', description: 'Tahoe City' },
  { id: 'snow-7', name: 'Hwy 80 at Truckee Scales WB', type: 'highway', lat: 39.36354, lng: -120.12443, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Truckee_Scales_JEO_NEV80_WB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80attruckeescaleswb/hwy80attruckeescaleswb.jpg', description: 'Truckee' },
  { id: 'snow-8', name: 'Hwy 80 at Truckee Scales EB', type: 'highway', lat: 39.362234, lng: -120.130051, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Truckee_Scales_NEV80_WB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80attruckeescales/hwy80attruckeescales.jpg', description: 'Truckee' },
  { id: 'snow-9', name: 'Hwy 89 at Granlibakken', type: 'highway', lat: 39.1617, lng: -120.1447, streamUrl: 'https://wzmedia.dot.ca.gov/D3/89_Granlibakken_Rd_JNO_PLA89_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy89atgranlibakken/hwy89atgranlibakken.jpg', description: 'Tahoe City' },
  { id: 'snow-10', name: 'Hwy 89/28 Junction', type: 'highway', lat: 39.16774, lng: -120.14546, streamUrl: 'https://wzmedia.dot.ca.gov/D3/89_JCT28_PLA89_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy89athwy28/hwy89athwy28.jpg', description: 'Tahoe City' },
  { id: 'snow-11', name: 'Hwy 89 at Fairway Dr', type: 'highway', lat: 39.164, lng: -120.1498, streamUrl: 'https://wzmedia.dot.ca.gov/D3/89_Fairway_Dr_JWO_PLA89_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy89atfairwaydr/hwy89atfairwaydr.jpg', description: 'Tahoe City' },
  { id: 'snow-12', name: 'Hwy 267 at Truckee Bypass', type: 'highway', lat: 39.33429, lng: -120.16323, streamUrl: 'https://wzmedia.dot.ca.gov/D3/267_Truckee_Bypass_NEV267_WB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy267attruckeebypass/hwy267attruckeebypass.jpg', description: 'Truckee' },
  { id: 'snow-13', name: 'Hwy 80/267 Junction', type: 'highway', lat: 39.33791, lng: -120.16833, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_JCT267_NEV80_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80at267/hwy80at267.jpg', description: 'Truckee' },
  { id: 'snow-14', name: 'Hwy 89 at Alpine Meadows', type: 'highway', lat: 39.18724, lng: -120.19489, streamUrl: 'https://wzmedia.dot.ca.gov/D3/89_Alpine_Meadows_PLA89_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy89atalpinemeadows/hwy89atalpinemeadows.jpg', description: 'Palisades Tahoe' },
  { id: 'snow-15', name: 'Hwy 89 at West River', type: 'highway', lat: 39.314744, lng: -120.204003, streamUrl: 'https://wzmedia.dot.ca.gov/D3/89_West_River_St_PLA89_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy89atwestriver/hwy89atwestriver.jpg', description: 'Truckee' },
  { id: 'snow-16', name: 'Hwy 80/89 Junction', type: 'highway', lat: 39.322884, lng: -120.207395, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_JCT89S_NEV80_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80athwy89/hwy80athwy89.jpg', description: 'Truckee' },
  { id: 'snow-17', name: 'Hwy 80 at Old Ag Station', type: 'highway', lat: 39.323597, lng: -120.219099, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_AG_Station_NEV80_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atoldagsta/hwy80atoldagsta.jpg', description: 'Truckee' },
  { id: 'snow-18', name: 'Hwy 80 at Donner Lake', type: 'highway', lat: 39.33075, lng: -120.285422, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Donner_Lake_Rd_JEO_NEV80_WB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atdonnerlake/hwy80atdonnerlake.jpg', description: 'Donner Lake' },
  { id: 'snow-19', name: 'Hwy 80 at Donner Summit', type: 'highway', lat: 39.339039, lng: -120.347722, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Donner_Summit_JWO_NEV80_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atdonnersummit/hwy80atdonnersummit.jpg', description: 'Donner Summit 7,239 ft' },
  { id: 'snow-20', name: 'Hwy 80 at Castle Peak', type: 'highway', lat: 39.334602, lng: -120.355626, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Castle_Peak_NEV80_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atcastlepeak/hwy80atcastlepeak.jpg', description: 'Near Boreal' },
  { id: 'snow-21', name: 'Hwy 80 at Soda Springs', type: 'highway', lat: 39.326506, lng: -120.389657, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Soda_Springs_NEV80_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atsodaspringseb/hwy80atsodaspringseb.jpg', description: 'Soda Springs' },
  { id: 'snow-22', name: 'Hwy 80 at Kingvale WB', type: 'highway', lat: 39.31582, lng: -120.439405, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Kingvale_PLA80_WB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atkingvalewb/hwy80atkingvalewb.jpg', description: 'Kingvale' },
  { id: 'snow-23', name: 'Hwy 80 at Kingvale EB', type: 'highway', lat: 39.313528, lng: -120.449498, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Kingvale_PLA80_EB_2.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atkingvaleeb2/hwy80atkingvaleeb2.jpg', description: 'Kingvale' },
  { id: 'snow-24', name: 'Hwy 80 at Whitmore Grade', type: 'highway', lat: 39.269867, lng: -120.719639, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Whitmore_Grade_PLA80_WB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atwhitmoregrade/hwy80atwhitmoregrade.jpg', description: 'Blue Canyon' },
  { id: 'snow-25', name: 'Hwy 80 at Crystal Springs', type: 'highway', lat: 39.209215, lng: -120.786343, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_crystal_springs.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atcrystalsprings/hwy80atcrystalsprings.jpg', description: 'Alta' },
  { id: 'snow-26', name: 'Hwy 80 at Dutch Flat', type: 'highway', lat: 39.188982, lng: -120.836073, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Dutch_Flat_PLA80_WB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atdutchflat/hwy80atdutchflat.jpg', description: 'Gold Run' },
  { id: 'snow-27', name: 'Hwy 80 at Colfax', type: 'highway', lat: 39.095665, lng: -120.949353, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Colfax_PLA80_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atcolfax/hwy80atcolfax.jpg', description: 'Colfax' },
  { id: 'snow-28', name: 'Hwy 80 at Applegate', type: 'highway', lat: 39.003707, lng: -120.993299, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Applegate_PLA80_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atapplegate/hwy80atapplegate.jpg', description: 'Applegate' }
];

// CALIFORNIA WATERWAYS (USGS River Webcams)
// ============================================
const WATERWAY_CAMERAS = [
  { id: 'water-0', name: 'Sacramento Deep Water Ship Channel', type: 'waterfront', lat: 38.5483, lng: -121.5603, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_Sacramento_River_Deep_Water_Ship_Channel_Marker_51/CA_Sacramento_River_Deep_Water_Ship_Channel_Marker_51_newest.jpg', description: 'Ship Traffic - Marker 51' },
  { id: 'water-1', name: 'Sacramento River at Freeport', type: 'waterfront', lat: 38.4567, lng: -121.4994, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_Sacramento_River_at_Freeport/CA_Sacramento_River_at_Freeport_newest.jpg', description: 'Sacramento River' },
  { id: 'water-2', name: 'Sacramento River at Collinsville', type: 'waterfront', lat: 38.0722, lng: -121.8489, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_Sacramento_R_A_Channel_Marker_5_A_Collinsville/CA_Sacramento_R_A_Channel_Marker_5_A_Collinsville_newest.jpg', description: 'Channel Marker 5' },
  { id: 'water-3', name: 'Cache Slough at Rio Vista', type: 'waterfront', lat: 38.1658, lng: -121.6839, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_Cache_Slough_at_South_Liberty_Island_near_Rio_Vista/CA_Cache_Slough_at_South_Liberty_Island_near_Rio_Vista_newest.jpg', description: 'South Liberty Island' },
  { id: 'water-4', name: 'Threemile Slough at Rio Vista', type: 'waterfront', lat: 38.1183, lng: -121.6833, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_Threemile_Slough_Nr_Rio_Vista_CA/CA_Threemile_Slough_Nr_Rio_Vista_CA_newest.jpg', description: 'Delta Waterway' },
  { id: 'water-5', name: 'False River near Oakley', type: 'waterfront', lat: 38.0283, lng: -121.6367, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_False_River_Near_Oakley/CA_False_River_Near_Oakley_newest.jpg', description: 'Delta Waterway' },
  { id: 'water-6', name: 'Dutch Slough at Jersey Island', type: 'waterfront', lat: 38.0167, lng: -121.6333, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_Dutch_Slough_below_Jersey_Island_Road_at_Jersey_Island/CA_Dutch_Slough_below_Jersey_Island_Road_at_Jersey_Island_newest.jpg', description: 'Delta Waterway' },
  { id: 'water-7', name: 'Old River near Byron', type: 'waterfront', lat: 37.8183, lng: -121.5767, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_Old_River_Near_Byron_CA/CA_Old_River_Near_Byron_CA_newest.jpg', description: 'Delta Waterway' },
  { id: 'water-8', name: 'Old River at Bacon Island', type: 'waterfront', lat: 37.9167, lng: -121.5333, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_Old_R_A_Bacon_Island/CA_Old_R_A_Bacon_Island_newest.jpg', description: 'Delta Waterway' },
  { id: 'water-9', name: 'Old River at Quimby Island', type: 'waterfront', lat: 38.0333, lng: -121.5167, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_Old_R_A_Quimby_Island_NR_Bethel/CA_Old_R_A_Quimby_Island_NR_Bethel_newest.jpg', description: 'Near Bethel Island' },
  { id: 'water-10', name: 'Middle River at Borden Hwy', type: 'waterfront', lat: 37.9167, lng: -121.4667, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_Middle_River_at_Middle_River/CA_Middle_River_at_Middle_River_newest.jpg', description: 'Delta Waterway' },
  { id: 'water-11', name: 'South Mokelumne at Walnut Grove', type: 'waterfront', lat: 38.2283, lng: -121.5133, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_S_Mokelumne_R_At_New_Hope_BR_NR_Walnut_Grove/CA_S_Mokelumne_R_At_New_Hope_BR_NR_Walnut_Grove_newest.jpg', description: 'New Hope Bridge' },
  { id: 'water-12', name: 'North Mokelumne near Walnut Grove', type: 'waterfront', lat: 38.2450, lng: -121.5083, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_North_Mokelumne_River_near_Walnut_Grove/CA_North_Mokelumne_River_near_Walnut_Grove_newest.jpg', description: 'Delta Waterway' },
  { id: 'water-13', name: 'Mokelumne at Andrus Island', type: 'waterfront', lat: 38.1833, lng: -121.5167, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_Mokelumne_River_at_Andrus_Island_near_Terminous/CA_Mokelumne_River_at_Andrus_Island_near_Terminous_newest.jpg', description: 'Near Terminous' },
  { id: 'water-14', name: 'Georgiana Slough Fish Barrier', type: 'waterfront', lat: 38.2533, lng: -121.5267, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_Georgiana_Slough_Salmonid_Migratory_Barrier/CA_Georgiana_Slough_Salmonid_Migratory_Barrier_newest.jpg', description: 'Salmon Barrier' },
  { id: 'water-15', name: 'Eel River at Fernbridge', type: 'waterfront', lat: 40.6283, lng: -124.2033, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_Eel_River_at_Fernbridge/CA_Eel_River_at_Fernbridge_newest.jpg', description: 'Humboldt County' },
  { id: 'water-16', name: 'Truckee River at Boca Bridge', type: 'waterfront', lat: 39.3867, lng: -120.1033, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_Truckee_River_at_Boca_Bridge_near_Truckee/CA_Truckee_River_at_Boca_Bridge_near_Truckee_newest.jpg', description: 'Near Truckee' },
  { id: 'water-17', name: 'San Lorenzo River at Big Trees', type: 'waterfront', lat: 37.0217, lng: -122.0283, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_San_Lorenzo_River_at_Big_Trees/CA_San_Lorenzo_River_at_Big_Trees_newest.jpg', description: 'Santa Cruz' },
  { id: 'water-18', name: 'Guadalupe River at San Jose', type: 'waterfront', lat: 37.3600, lng: -121.9250, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_GUADALUPE_R_ABV_HWY_101_A_SAN_JOSE_CA/CA_GUADALUPE_R_ABV_HWY_101_A_SAN_JOSE_CA_newest.jpg', description: 'Above Hwy 101' },
  { id: 'water-19', name: 'Salinas River near Bradley', type: 'waterfront', lat: 35.8600, lng: -120.8050, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_SALINAS_R_NR_BRADLEY_CA/CA_SALINAS_R_NR_BRADLEY_CA_newest.jpg', description: 'Monterey County' },
  { id: 'water-20', name: 'Topanga Creek at Malibu', type: 'waterfront', lat: 34.0400, lng: -118.5850, embedType: 'usgs', posterUrl: 'https://usgs-nims-images.s3.amazonaws.com/overlay/CA_Topanga_C_A_Hwy_1_Bridge_nr_Malibu/CA_Topanga_C_A_Hwy_1_Bridge_nr_Malibu_newest.jpg', description: 'PCH Bridge' }
];

// ELK GROVE CAMERAS (Caltrans District 3)
// ============================================
const ELKGROVE_CAMERAS = [
  { id: 'eg-0', name: "Hwy 5 at Florin", type: 'highway', lat: 38.495353, lng: -121.51647, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_Florin_Rd_SAC5_MD.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5atflorin/hwy5atflorin.jpg', description: 'Sacramento' },
  { id: 'eg-1', name: "Hwy 99 at Grantline", type: 'highway', lat: 38.376488, lng: -121.361428, streamUrl: 'https://wzmedia.dot.ca.gov/D3/99_Grantline_Rd_OC_SAC99_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy99atgrantline/hwy99atgrantline.jpg', description: 'Elk Grove' },
  { id: 'eg-2', name: "Hwy 5 at Laguna SB", type: 'highway', lat: 38.4386, lng: -121.490253, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_Laguna_Blvd_JNO_SAC5_SB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5atlagunasb/hwy5atlagunasb.jpg', description: 'Sacramento' },
  { id: 'eg-3', name: "Hwy 5 at Laguna NB", type: 'highway', lat: 38.435527, lng: -121.489032, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_Laguna_Blvd_JNO_SAC5_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5atlagunanb/hwy5atlagunanb.jpg', description: 'Elk Grove' },
  { id: 'eg-4', name: "Hwy 99 at Sheldon", type: 'highway', lat: 38.446887, lng: -121.406059, streamUrl: 'https://wzmedia.dot.ca.gov/D3/99_Sheldon_Rd_JNO_SAC99_SB_1.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/sheldonrdjnosac99sb1/sheldonrdjnosac99sb1.jpg', description: 'Elk Grove' },
  { id: 'eg-5', name: "Hwy 5 at Twin Cities", type: 'highway', lat: 38.27609, lng: -121.45575, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_Twin_Cities_Rd_JSO_SAC5_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5attwincities/hwy5attwincities.jpg', description: 'Elk Grove' },
  { id: 'eg-6', name: "Hwy 5 at Elk Grove", type: 'highway', lat: 38.408888, lng: -121.484446, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_Elk_Grove_OC_SAC5_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5atelkgrove/hwy5atelkgrove.jpg', description: 'Elk Grove' },
  { id: 'eg-7', name: "Hwy 99 at Calvine", type: 'highway', lat: 38.45757, lng: -121.41135, streamUrl: 'https://wzmedia.dot.ca.gov/D3/99_Calvine_Rd_JNO_SAC99_SB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy99atcalvine/hwy99atcalvine.jpg', description: 'Elk Grove' },
  { id: 'eg-8', name: "Hwy 99 at Eschinger", type: 'highway', lat: 38.362331, lng: -121.347407, streamUrl: 'https://wzmedia.dot.ca.gov/D3/99_Eschinger_Rd_SAC99_SB_1.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy99ateschinger/hwy99ateschinger.jpg', description: 'Elk Grove' },
  { id: 'eg-9', name: "Hwy 99 at Dillard", type: 'highway', lat: 38.34234, lng: -121.334628, streamUrl: 'https://wzmedia.dot.ca.gov/D3/99_Dillard_Rd_SAC99_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy99atdillard/hwy99atdillard.jpg', description: 'Elk Grove' },
  { id: 'eg-10', name: "Hwy 99 at Florin NB", type: 'highway', lat: 38.495338, lng: -121.44462, streamUrl: 'https://wzmedia.dot.ca.gov/D3/99_Florin_Rd_JSO_SAC99_NB_1.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy99atflorinrdjsosac99nb1/hwy99atflorinrdjsosac99nb1.jpg', description: 'Florin' },
  { id: 'eg-11', name: "Hwy 99 at Florin SB", type: 'highway', lat: 38.495338, lng: -121.44462, streamUrl: 'https://wzmedia.dot.ca.gov/D3/99_Florin_Rd_JSO_SAC99_NB_2.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy99atflorinrdjsosac99nb2/hwy99atflorinrdjsosac99nb2.jpg', description: 'Florin' },
  { id: 'eg-12', name: "Hwy 99 at Sheldon 2", type: 'highway', lat: 38.446887, lng: -121.406059, streamUrl: 'https://wzmedia.dot.ca.gov/D3/99_Sheldon_Rd_JNO_SAC99_SB_2.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/sheldonrdjnosac99sb2/sheldonrdjnosac99sb2.jpg', description: 'Elk Grove' },
  { id: 'eg-13', name: "Hwy 99 at Sheldon 3", type: 'highway', lat: 38.446887, lng: -121.406059, streamUrl: 'https://wzmedia.dot.ca.gov/D3/99_Sheldon_Rd_JNO_SAC99_SB_3.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/sheldonrdjnosac99sb3/sheldonrdjnosac99sb3.jpg', description: 'Elk Grove' }
];

// SACRAMENTO CAMERAS (Caltrans District 3)
// ============================================
const SACRAMENTO_CAMERAS = [
  { id: 'sac-0', name: "Hwy 5 at Pocket", type: 'highway', lat: 38.481128, lng: -121.510528, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_Pocket_Rd_OC_SAC5_SB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5atpocket/hwy5atpocket.jpg', description: 'Sacramento' },
  { id: 'sac-1', name: "Hwy 5 at Gloria", type: 'highway', lat: 38.509961, lng: -121.522427, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_Gloria_Dr_SAC5_SB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5atgloria/hwy5atgloria.jpg', description: 'Sacramento' },
  { id: 'sac-2', name: "Hwy 5 at 43rd Ave", type: 'highway', lat: 38.516437, lng: -121.52178, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_43rd_Ave_SAC5_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5at43rdave/hwy5at43rdave.jpg', description: 'Sacramento' },
  { id: 'sac-3', name: "Hwy 5 at Seamas", type: 'highway', lat: 38.526032, lng: -121.521413, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_Seamas_Ave_JNO_SAC5_SB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5atseamas/hwy5atseamas.jpg', description: 'Sacramento' },
  { id: 'sac-4', name: "Hwy 5 at Sutterville", type: 'highway', lat: 38.540832, lng: -121.510692, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_Sutterville_Rd_SAC5_MD.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5atsutterville/hwy5atsutterville.jpg', description: 'Sacramento' },
  { id: 'sac-5', name: "Hwy 5 at Hwy 50", type: 'highway', lat: 38.568818, lng: -121.509993, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_JCT50_SAC5_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5athwy50/hwy5athwy50.jpg', description: 'Sacramento' },
  { id: 'sac-6', name: "Hwy 5 at P St", type: 'highway', lat: 38.577828, lng: -121.507587, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_P_St_SAC5_SB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5atpst/hwy5atpst.jpg', description: 'Sacramento' },
  { id: 'sac-7', name: "Hwy 5 at Richards", type: 'highway', lat: 38.597687, lng: -121.503231, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_Richards_Blvd_SAC5_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5atrichards/hwy5atrichards.jpg', description: 'Sacramento' },
  { id: 'sac-8', name: "Hwy 5/80 Junction", type: 'highway', lat: 38.624972, lng: -121.517136, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_JCT5_OC_SAC80_MD.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5athwy80/hwy5athwy80.jpg', description: 'Sacramento' },
  { id: 'sac-9', name: "Hwy 50 at 4th St", type: 'highway', lat: 38.56824, lng: -121.50902, streamUrl: 'https://wzmedia.dot.ca.gov/D3/50_4th_St_SAC50_WB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy50at4thst/hwy50at4thst.jpg', description: 'Sacramento' },
  { id: 'sac-10', name: "Hwy 50 at Howe Ave", type: 'highway', lat: 38.554517, lng: -121.40696, streamUrl: 'https://wzmedia.dot.ca.gov/D3/50_Howe_Ave_SAC50_WB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy50athoweave/hwy50athoweave.jpg', description: 'Sacramento' },
  { id: 'sac-11', name: "Hwy 51 at T St", type: 'highway', lat: 38.560102, lng: -121.472602, streamUrl: 'https://wzmedia.dot.ca.gov/D3/51_T_St_SAC51_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy51attst/hwy51attst.jpg', description: 'Sacramento' },
  { id: 'sac-12', name: "Hwy 51 at N St", type: 'highway', lat: 38.569359, lng: -121.468902, streamUrl: 'https://wzmedia.dot.ca.gov/D3/51_N_St_SAC51_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy51atnst/hwy51atnst.jpg', description: 'Sacramento' },
  { id: 'sac-13', name: "Hwy 51 at E St", type: 'highway', lat: 38.578995, lng: -121.464797, streamUrl: 'https://wzmedia.dot.ca.gov/D3/51_E_St_UC_SAC51_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy51atest/hwy51atest.jpg', description: 'Sacramento' },
  { id: 'sac-14', name: "Hwy 51 at Exposition", type: 'highway', lat: 38.597162, lng: -121.443897, streamUrl: 'https://wzmedia.dot.ca.gov/D3/51_Exposition_Blvd_OC_SAC51_SB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy51atexpositionblvd/hwy51atexpositionblvd.jpg', description: 'Sacramento' },
  { id: 'sac-15', name: "Hwy 51 at Arden", type: 'highway', lat: 38.604544, lng: -121.433335, streamUrl: 'https://wzmedia.dot.ca.gov/D3/51_Arden_Way_JNO_SAC51_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy51atarden/hwy51atarden.jpg', description: 'Sacramento' },
  { id: 'sac-16', name: "Hwy 51 at El Camino", type: 'highway', lat: 38.611313, lng: -121.425964, streamUrl: 'https://wzmedia.dot.ca.gov/D3/51_El_Camino_OC_SAC51_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy51atelcaminoave/hwy51atelcaminoave.jpg', description: 'Sacramento' },
  { id: 'sac-17', name: "Hwy 51 at Watt", type: 'highway', lat: 38.639835, lng: -121.383156, streamUrl: 'https://wzmedia.dot.ca.gov/D3/51_Watt_Ave_OC_SAC51_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy51atwatt/hwy51atwatt.jpg', description: 'Sacramento' },
  { id: 'sac-18', name: "Hwy 65 at Pleasant Grove", type: 'highway', lat: 38.78663, lng: -121.284268, streamUrl: 'https://wzmedia.dot.ca.gov/D3/65_Pleasant_Grove_Blvd_OC_PLA65_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy65atpleasantgrove/hwy65atpleasantgrove.jpg', description: 'Roseville' },
  { id: 'sac-19', name: "Hwy 80 at West Capitol", type: 'highway', lat: 38.573915, lng: -121.581819, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_West_Capitol_Ave_JWO_YOL80_WB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atwestcapitol/hwy80atwestcapitol.jpg', description: 'West Sacramento' },
  { id: 'sac-20', name: "Hwy 80 at Bryte Bend", type: 'highway', lat: 38.602967, lng: -121.544722, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Bryte_Bend_Bridge_SAC80_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atbrytebend/hwy80atbrytebend.jpg', description: 'Sacramento' },
  { id: 'sac-21', name: "Hwy 80 at Truxel", type: 'highway', lat: 38.634014, lng: -121.50092, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Truxel_Rd_OC_SAC80_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80attruxel/hwy80attruxel.jpg', description: 'Sacramento' },
  { id: 'sac-22', name: "Hwy 80 at Northgate", type: 'highway', lat: 38.640668, lng: -121.47791, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Northgate_Blvd_JWO_SAC80_MD.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atnorthgate/hwy80atnorthgate.jpg', description: 'Sacramento' },
  { id: 'sac-23', name: "Hwy 80 at Norwood", type: 'highway', lat: 38.641702, lng: -121.457075, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Norwood_Ave_OC_SAC80_WB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atnorwood/hwy80atnorwood.jpg', description: 'Sacramento' },
  { id: 'sac-24', name: "Hwy 80 at Raley", type: 'highway', lat: 38.643198, lng: -121.429317, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Raley_Blvd_OC_SAC80_WBy.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atraley/hwy80atraley.jpg', description: 'Sacramento' },
  { id: 'sac-25', name: "Hwy 80 at Greenback", type: 'highway', lat: 38.682718, lng: -121.336574, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Greenback_Ln_OC_SAC80_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atgreenback/hwy80atgreenback.jpg', description: 'Sacramento' },
  { id: 'sac-26', name: "Hwy 80 at Antelope", type: 'highway', lat: 38.707251, lng: -121.310319, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Antelope_Rd_OC_SAC80_WB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atantelope/hwy80atantelope.jpg', description: 'Citrus Heights' },
  { id: 'sac-27', name: "Hwy 80 at Darling", type: 'highway', lat: 38.735825, lng: -121.278563, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Darling_Way_PLA80_WB_1.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atdarling1/hwy80atdarling1.jpg', description: 'Roseville' },
  { id: 'sac-28', name: "Hwy 99 at 47th Ave", type: 'highway', lat: 38.51022, lng: -121.46024, streamUrl: 'https://wzmedia.dot.ca.gov/D3/99_47th_Ave_OC_SAC99_SB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy99at47thave/hwy99at47thave.jpg', description: 'Sacramento' },
  { id: 'sac-29', name: "Hwy 99 at 4th Ave", type: 'highway', lat: 38.55203, lng: -121.47399, streamUrl: 'https://wzmedia.dot.ca.gov/D3/99_4th_Ave_SAC99_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy99at4thave/hwy99at4thave.jpg', description: 'Sacramento' },
  { id: 'sac-30', name: "Hwy 5 at Del Paso", type: 'highway', lat: 38.649567, lng: -121.529352, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_Del_Paso_Rd_JSO_SAC5_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5atdelpaso/hwy5atdelpaso.jpg', description: 'Sacramento' },
  { id: 'sac-31', name: "Hwy 99 at Elkhorn", type: 'highway', lat: 38.691962, lng: -121.540398, streamUrl: 'https://wzmedia.dot.ca.gov/D3/99_W_Elkhorn_Blvd_JNO_SAC99_SB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy99atelkhorn/hwy99atelkhorn.jpg', description: 'Sacramento' },
  { id: 'sac-32', name: "Hwy 80 at Taylor", type: 'highway', lat: 38.765875, lng: -121.25594, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Taylor_Rd_OC_PLA80_WB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80attaylor/hwy80attaylor.jpg', description: 'Roseville' },
  { id: 'sac-33', name: "Hwy 65/80 Junction", type: 'highway', lat: 38.770111, lng: -121.24929, streamUrl: 'https://wzmedia.dot.ca.gov/D3/65_JCT80_PLA65_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy65athwy80/hwy65athwy80.jpg', description: 'Roseville' },
  { id: 'sac-34', name: "Hwy 99 at Fruitridge", type: 'highway', lat: 38.523998, lng: -121.46752, streamUrl: 'https://wzmedia.dot.ca.gov/D3/99_Fruitridge_Rd_JSO_SAC99_SB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy99atfruitridge/hwy99atfruitridge.jpg', description: 'Sacramento' },
  { id: 'sac-35', name: "Hwy 5 at 25th", type: 'highway', lat: 38.53381, lng: -121.51749, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_25th_Ave_SAC5_SB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5at25th/hwy5at25th.jpg', description: 'Sacramento' },
  { id: 'sac-36', name: "Hwy 5 at W El Camino", type: 'highway', lat: 38.61488, lng: -121.51238, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_W_El_Camino_OC_SAC5_SB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5atwelcamino/hwy5atwelcamino.jpg', description: 'Sacramento' },
  { id: 'sac-37', name: "Hwy 80 at Riverside", type: 'highway', lat: 38.72491, lng: -121.29014, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Riverside_Ave_OC_PLA80_WB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atriverside/hwy80atriverside.jpg', description: 'Roseville' },
  { id: 'sac-38', name: "Hwy 80 at Douglas", type: 'highway', lat: 38.74418, lng: -121.27008, streamUrl: 'https://wzmedia.dot.ca.gov/D3/80_Douglas_Blvd_OC_PLA80_EB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy80atdouglas/hwy80atdouglas.jpg', description: 'Roseville' },
  { id: 'sac-39', name: "Hwy 5 at Cosumnes", type: 'highway', lat: 38.46643, lng: -121.49646, streamUrl: 'https://wzmedia.dot.ca.gov/D3/5_Cosumnes_River_Blvd_OC_SAC5_NB.stream/playlist.m3u8', posterUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/hwy5atcosumnes/hwy5atcosumnes.jpg', description: 'Sacramento' }
];

// SANTA CRUZ CAMERAS (Caltrans District 5)
// ============================================
const SANTACRUZ_CAMERAS = [
  {
    id: 'sc-0',
    name: "SR-1 : East of Morrissey Blvd",
    type: 'highway',
    lat: 36.98836,
    lng: -121.998833,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atEastofMorriseyBlvd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1eastofmorrisseyblvd/sr1eastofmorrisseyblvd.jpg',
    description: 'Santa Cruz'
  },
  {
    id: 'sc-1',
    name: "SR-1 : Emeline Avenue",
    type: 'highway',
    lat: 36.989544,
    lng: -122.019584,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atEmelineAve.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1emelineavenue/sr1emelineavenue.jpg',
    description: 'Santa Cruz'
  },
  {
    id: 'sc-2',
    name: "SR-17 : Fishhook",
    type: 'highway',
    lat: 36.992045,
    lng: -122.019756,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/17atPasatiempoDr.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr17fishhook/sr17fishhook.jpg',
    description: 'Santa Cruz'
  },
  {
    id: 'sc-3',
    name: "SR-1 : Ocean Street",
    type: 'highway',
    lat: 36.988023,
    lng: -122.023243,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/17atOceanSt.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1oceanstreet/sr1oceanstreet.jpg',
    description: 'Santa Cruz'
  },
  {
    id: 'sc-4',
    name: "SR-17 : Laurel Curves",
    type: 'highway',
    lat: 37.106263,
    lng: -121.975782,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/17atLaurelRd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr17laurelcurves/sr17laurelcurves.jpg',
    description: 'Scotts Valley'
  },
  {
    id: 'sc-5',
    name: "SR-1 : 41st Avenue",
    type: 'highway',
    lat: 36.982871,
    lng: -121.969751,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atWof41stAve.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr141stavenue/sr141stavenue.jpg',
    description: 'Santa Cruz'
  },
  {
    id: 'sc-6',
    name: "SR-1 : Salinas Road",
    type: 'highway',
    lat: 36.869708,
    lng: -121.769591,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atSalinasRd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1salinasroad/sr1salinasroad.jpg',
    description: 'Watsonville'
  },
  {
    id: 'sc-7',
    name: "SR-1 : West of Morrissey Blvd",
    type: 'highway',
    lat: 36.988597,
    lng: -122.006623,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atWofMorriseyBlvd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1westofmorrisseyblvd/sr1westofmorrisseyblvd.jpg',
    description: 'Santa Cruz'
  },
  {
    id: 'sc-8',
    name: "SR-1 : Larkin Valley Rd",
    type: 'highway',
    lat: 36.960124,
    lng: -121.861643,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atLarkinValleyRd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1larkinvalleyrd/sr1larkinvalleyrd.jpg',
    description: 'Watsonville'
  },
  {
    id: 'sc-9',
    name: "SR-1 : North of Mar Monte Ave",
    type: 'highway',
    lat: 36.955485,
    lng: -121.856843,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atSofLarkinValleyRd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1northofmarmonteave/sr1northofmarmonteave.jpg',
    description: 'Watsonville'
  },
  {
    id: 'sc-10',
    name: "SR-1 : South of Mar Monte Ave",
    type: 'highway',
    lat: 36.94592,
    lng: -121.845768,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atMarMonteAve.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1southofmarmonteave/sr1southofmarmonteave.jpg',
    description: 'Watsonville'
  },
  {
    id: 'sc-11',
    name: "SR-1 : North of Buena Vista Dr",
    type: 'highway',
    lat: 36.935328,
    lng: -121.824297,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atNofBuenaVistaDr.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1northofbuenavistadr/sr1northofbuenavistadr.jpg',
    description: 'Watsonville'
  },
  {
    id: 'sc-12',
    name: "SR-1 : Buena Vista Dr",
    type: 'highway',
    lat: 36.931435,
    lng: -121.811109,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atBuenaVistaDr.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1buenavistadr/sr1buenavistadr.jpg',
    description: 'Watsonville'
  },
  {
    id: 'sc-13',
    name: "SR-1 : SR-152 Southbound Exit",
    type: 'highway',
    lat: 36.922851,
    lng: -121.794652,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atRoute152SBExit.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1sr152southboundexit/sr1sr152southboundexit.jpg',
    description: 'Watsonville'
  },
  {
    id: 'sc-14',
    name: "SR-1 : Green Valley Rd",
    type: 'highway',
    lat: 36.911436,
    lng: -121.784709,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atHarkinsSloughRd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1greenvalleyrd/sr1greenvalleyrd.jpg',
    description: 'Watsonville'
  },
  {
    id: 'sc-15',
    name: "SR-1 : SR-129 Southbound Exit",
    type: 'highway',
    lat: 36.89759,
    lng: -121.776447,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atRoute129SBExit.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1sr129southboundexit/sr1sr129southboundexit.jpg',
    description: 'Watsonville'
  },
  {
    id: 'sc-16',
    name: "SR-1 : SR-129 Northbound Exit",
    type: 'highway',
    lat: 36.890663,
    lng: -121.773172,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atRoute129NBExit.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1sr129northboundexit/sr1sr129northboundexit.jpg',
    description: 'Watsonville'
  },
  {
    id: 'sc-17',
    name: "SR-1 : Freedom Blvd",
    type: 'highway',
    lat: 36.970754,
    lng: -121.873463,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atFreedomBlvd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1freedomblvd/sr1freedomblvd.jpg',
    description: 'Aptos'
  },
  {
    id: 'sc-18',
    name: "SR-1 : Park Ave",
    type: 'highway',
    lat: 36.984141,
    lng: -121.933077,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atParkAve.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1parkave/sr1parkave.jpg',
    description: 'Aptos'
  },
  {
    id: 'sc-19',
    name: "SR-1 : Rio Del Mar Blvd",
    type: 'highway',
    lat: 36.975082,
    lng: -121.885705,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atRiodelMarBlvd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1riodelmarblvd/sr1riodelmarblvd.jpg',
    description: 'Aptos'
  },
  {
    id: 'sc-20',
    name: "SR-1 : Between Park Ave and Bay Ave",
    type: 'highway',
    lat: 36.983834,
    lng: -121.948635,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atEofCapitolaAve.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1betweenparkaveandbayave/sr1betweenparkaveandbayave.jpg',
    description: 'Capitola'
  },
  {
    id: 'sc-21',
    name: "SR-1 : Bay Ave / Porter St",
    type: 'highway',
    lat: 36.98343,
    lng: -121.95669,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atBayAve-PorterSt.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1bayaveporterst/sr1bayaveporterst.jpg',
    description: 'Soquel'
  },
  {
    id: 'sc-22',
    name: "SR-1 : 41st Ave Southbound Onramp",
    type: 'highway',
    lat: 36.982525,
    lng: -121.964124,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atEof41stAve.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr141stavesouthboundonramp/sr141stavesouthboundonramp.jpg',
    description: 'Capitola'
  },
  {
    id: 'sc-23',
    name: "SR-1 : Soquel Ave",
    type: 'highway',
    lat: 36.987356,
    lng: -121.986488,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atSoquelAve.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1soquelave/sr1soquelave.jpg',
    description: 'Santa Cruz'
  },
  {
    id: 'sc-24',
    name: "SR-17 : South of Summit Road",
    type: 'highway',
    lat: 37.130361,
    lng: -121.978649,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/17SouthoftheSummit.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr17southofsummitroad/sr17southofsummitroad.jpg',
    description: 'Los Gatos'
  },
  {
    id: 'sc-25',
    name: "SR-17 : Old Santa Cruz Highway",
    type: 'highway',
    lat: 37.127378,
    lng: -121.975165,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/17atOldSantaCruzHwy.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr17oldsantacruzhighway/sr17oldsantacruzhighway.jpg',
    description: 'Los Gatos'
  },
  {
    id: 'sc-26',
    name: "SR-1 : Trafton Rd",
    type: 'highway',
    lat: 36.877342,
    lng: -121.770952,
    streamUrl: 'https://wzmedia.dot.ca.gov/D5/1atTraftonRd.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d5/cctv/image/sr1traftonrd/sr1traftonrd.jpg',
    description: 'Watsonville'
  }
];

// PHOENIX ARIZONA CAMERAS (ADOT via AZ511)
// ============================================
const PHOENIX_CAMERAS = [
  {
    id: 'phx-0',
    name: 'I-10 @ 51st Ave',
    type: 'highway',
    lat: 33.4634673400001,
    lng: -112.16941,
    posterUrl: 'https://az511.gov/map/Cctv/823',
    embedType: 'az511',
    description: 'Phoenix'
  },
  {
    id: 'phx-1',
    name: 'I-10 @ 79th Ave',
    type: 'highway',
    lat: 33.4624590400001,
    lng: -112.229339,
    posterUrl: 'https://az511.gov/map/Cctv/819',
    embedType: 'az511',
    description: 'Phoenix'
  },
  {
    id: 'phx-2',
    name: 'I-10 @ 107th Ave',
    type: 'highway',
    lat: 33.4616174500001,
    lng: -112.2906696,
    posterUrl: 'https://az511.gov/map/Cctv/813',
    embedType: 'az511',
    description: 'Phoenix'
  },
  {
    id: 'phx-3',
    name: 'I-10 @ 16th St',
    type: 'highway',
    lat: 33.4616373700001,
    lng: -112.0451663,
    posterUrl: 'https://az511.gov/map/Cctv/845',
    embedType: 'az511',
    description: 'Downtown Phoenix'
  },
  {
    id: 'phx-4',
    name: 'I-10 @ 19th Ave',
    type: 'highway',
    lat: 33.4617239500001,
    lng: -112.0986801,
    posterUrl: 'https://az511.gov/map/Cctv/830',
    embedType: 'az511',
    description: 'Phoenix'
  },
  {
    id: 'phx-5',
    name: 'I-10 @ 7th St',
    type: 'highway',
    lat: 33.46194683,
    lng: -112.065675,
    posterUrl: 'https://az511.gov/map/Cctv/843',
    embedType: 'az511',
    description: 'Downtown Phoenix'
  },
  {
    id: 'phx-6',
    name: 'I-10 Tunnel EB',
    type: 'tunnel',
    lat: 33.46149387,
    lng: -112.0776726,
    posterUrl: 'https://az511.gov/map/Cctv/835',
    embedType: 'az511',
    description: 'Downtown Phoenix'
  },
  {
    id: 'phx-7',
    name: 'I-10 Tunnel WB',
    type: 'tunnel',
    lat: 33.46149689,
    lng: -112.075333,
    posterUrl: 'https://az511.gov/map/Cctv/837',
    embedType: 'az511',
    description: 'Downtown Phoenix'
  },
  {
    id: 'phx-8',
    name: 'I-10 @ Salt River Bridge',
    type: 'bridge',
    lat: 33.42060007,
    lng: -112.020103,
    posterUrl: 'https://az511.gov/map/Cctv/850',
    embedType: 'az511',
    description: 'Phoenix'
  },
  {
    id: 'phx-9',
    name: 'I-17 @ Camelback Rd',
    type: 'highway',
    lat: 33.5095,
    lng: -112.0978,
    posterUrl: 'https://az511.gov/map/Cctv/886',
    embedType: 'az511',
    description: 'Phoenix'
  },
  {
    id: 'phx-10',
    name: 'I-17 @ Indian School Rd',
    type: 'highway',
    lat: 33.4946,
    lng: -112.0978,
    posterUrl: 'https://az511.gov/map/Cctv/889',
    embedType: 'az511',
    description: 'Phoenix'
  },
  {
    id: 'phx-11',
    name: 'I-17 @ Thomas Rd',
    type: 'highway',
    lat: 33.4804,
    lng: -112.0978,
    posterUrl: 'https://az511.gov/map/Cctv/892',
    embedType: 'az511',
    description: 'Phoenix'
  },
  {
    id: 'phx-12',
    name: 'I-17 @ McDowell Rd',
    type: 'highway',
    lat: 33.4660,
    lng: -112.0978,
    posterUrl: 'https://az511.gov/map/Cctv/895',
    embedType: 'az511',
    description: 'Phoenix'
  },
  {
    id: 'phx-13',
    name: 'I-17 @ Dunlap Ave',
    type: 'highway',
    lat: 33.5687,
    lng: -112.0978,
    posterUrl: 'https://az511.gov/map/Cctv/900',
    embedType: 'az511',
    description: 'Phoenix'
  },
  {
    id: 'phx-14',
    name: 'I-17 @ Peoria Ave',
    type: 'highway',
    lat: 33.5804,
    lng: -112.0978,
    posterUrl: 'https://az511.gov/map/Cctv/903',
    embedType: 'az511',
    description: 'Phoenix'
  },
  {
    id: 'phx-15',
    name: 'I-17 @ Thunderbird Rd',
    type: 'highway',
    lat: 33.6102,
    lng: -112.0978,
    posterUrl: 'https://az511.gov/map/Cctv/907',
    embedType: 'az511',
    description: 'Phoenix'
  },
  {
    id: 'phx-16',
    name: 'I-17 @ Bell Rd',
    type: 'highway',
    lat: 33.6400,
    lng: -112.0978,
    posterUrl: 'https://az511.gov/map/Cctv/910',
    embedType: 'az511',
    description: 'Phoenix'
  },
  {
    id: 'phx-17',
    name: 'Loop 101 @ Scottsdale Rd',
    type: 'highway',
    lat: 33.6170,
    lng: -111.9260,
    posterUrl: 'https://az511.gov/map/Cctv/1120',
    embedType: 'az511',
    description: 'Scottsdale'
  },
  {
    id: 'phx-18',
    name: 'Loop 101 @ Shea Blvd',
    type: 'highway',
    lat: 33.5815,
    lng: -111.9260,
    posterUrl: 'https://az511.gov/map/Cctv/1125',
    embedType: 'az511',
    description: 'Scottsdale'
  },
  {
    id: 'phx-19',
    name: 'Loop 101 @ Indian Bend Rd',
    type: 'highway',
    lat: 33.5520,
    lng: -111.9260,
    posterUrl: 'https://az511.gov/map/Cctv/1130',
    embedType: 'az511',
    description: 'Scottsdale'
  },
  {
    id: 'phx-20',
    name: 'Loop 101 @ McDowell Rd',
    type: 'highway',
    lat: 33.4660,
    lng: -111.9260,
    posterUrl: 'https://az511.gov/map/Cctv/1140',
    embedType: 'az511',
    description: 'Scottsdale'
  },
  {
    id: 'phx-21',
    name: 'Loop 202 @ Scottsdale Rd',
    type: 'highway',
    lat: 33.4383,
    lng: -111.9260,
    posterUrl: 'https://az511.gov/map/Cctv/1200',
    embedType: 'az511',
    description: 'Tempe'
  },
  {
    id: 'phx-22',
    name: 'Loop 202 @ Mill Ave',
    type: 'highway',
    lat: 33.4265,
    lng: -111.9395,
    posterUrl: 'https://az511.gov/map/Cctv/1205',
    embedType: 'az511',
    description: 'Tempe'
  },
  {
    id: 'phx-23',
    name: 'Loop 202 @ Rural Rd',
    type: 'highway',
    lat: 33.4265,
    lng: -111.9260,
    posterUrl: 'https://az511.gov/map/Cctv/1210',
    embedType: 'az511',
    description: 'Tempe'
  },
  {
    id: 'phx-24',
    name: 'Loop 202 @ Price Rd',
    type: 'highway',
    lat: 33.4265,
    lng: -111.8960,
    posterUrl: 'https://az511.gov/map/Cctv/1215',
    embedType: 'az511',
    description: 'Tempe'
  },
  {
    id: 'phx-25',
    name: 'US-60 @ Stapley Dr',
    type: 'highway',
    lat: 33.4137,
    lng: -111.8132,
    posterUrl: 'https://az511.gov/map/Cctv/1300',
    embedType: 'az511',
    description: 'Mesa'
  },
  {
    id: 'phx-26',
    name: 'US-60 @ Gilbert Rd',
    type: 'highway',
    lat: 33.4137,
    lng: -111.7890,
    posterUrl: 'https://az511.gov/map/Cctv/1305',
    embedType: 'az511',
    description: 'Mesa'
  },
  {
    id: 'phx-27',
    name: 'US-60 @ Val Vista Dr',
    type: 'highway',
    lat: 33.4137,
    lng: -111.7550,
    posterUrl: 'https://az511.gov/map/Cctv/1310',
    embedType: 'az511',
    description: 'Mesa'
  },
  {
    id: 'phx-28',
    name: 'I-10 @ Loop 303',
    type: 'interchange',
    lat: 33.46229644,
    lng: -112.4288209,
    posterUrl: 'https://az511.gov/map/Cctv/805',
    embedType: 'az511',
    description: 'Goodyear'
  },
  {
    id: 'phx-29',
    name: 'I-10 @ Loop 101',
    type: 'interchange',
    lat: 33.4621619600001,
    lng: -112.266984,
    posterUrl: 'https://az511.gov/map/Cctv/816',
    embedType: 'az511',
    description: 'Phoenix'
  },
  {
    id: 'phx-30',
    name: 'I-10 @ Ray Rd',
    type: 'highway',
    lat: 33.3196629400001,
    lng: -111.9727046,
    posterUrl: 'https://az511.gov/map/Cctv/862',
    embedType: 'az511',
    description: 'Chandler'
  },
  {
    id: 'phx-31',
    name: 'I-10 @ Chandler Blvd',
    type: 'highway',
    lat: 33.3048233800001,
    lng: -111.971914,
    posterUrl: 'https://az511.gov/map/Cctv/864',
    embedType: 'az511',
    description: 'Chandler'
  },
  {
    id: 'phx-32',
    name: 'I-10 @ Estrella Pkwy',
    type: 'highway',
    lat: 33.46167045,
    lng: -112.3929253,
    posterUrl: 'https://az511.gov/map/Cctv/807',
    embedType: 'az511',
    description: 'Goodyear'
  },
  {
    id: 'phx-33',
    name: 'I-10 @ Perryville Rd',
    type: 'highway',
    lat: 33.4616584,
    lng: -112.4611569,
    posterUrl: 'https://az511.gov/map/Cctv/803',
    embedType: 'az511',
    description: 'Buckeye'
  },
  {
    id: 'phx-34',
    name: 'I-10 @ Citrus Rd',
    type: 'highway',
    lat: 33.46176861,
    lng: -112.4444879,
    posterUrl: 'https://az511.gov/map/Cctv/804',
    embedType: 'az511',
    description: 'Buckeye'
  }
];

const MALIBU_CAMERAS = [
  {
    id: 'malibu-0',
    name: 'SR-1 : Malibu Canyon Rd',
    type: 'highway',
    lat: 34.034917,
    lng: -118.703333,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-202.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1202malibucanyonrd/sr1202malibucanyonrd.jpg',
    description: 'Malibu'
  },
  {
    id: 'malibu-1',
    name: 'SR-1 : Webb Way',
    type: 'highway',
    lat: 34.034833,
    lng: -118.691583,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-201.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1201webbway/sr1201webbway.jpg',
    description: 'Malibu'
  },
  {
    id: 'malibu-2',
    name: 'SR-1 : Cross Creek Way',
    type: 'highway',
    lat: 34.034306,
    lng: -118.685028,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-200.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1200crosscreekway/sr1200crosscreekway.jpg',
    description: 'Malibu'
  },
  {
    id: 'malibu-3',
    name: 'SR-1 : Malibu Pier',
    type: 'landmark',
    lat: 34.037361,
    lng: -118.677,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-250.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1250malibupier/sr1250malibupier.jpg',
    description: 'Malibu Pier'
  },
  {
    id: 'malibu-4',
    name: 'SR-1 : Malibu Inn',
    type: 'highway',
    lat: 34.039472,
    lng: -118.669528,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-249.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1249malibuinn/sr1249malibuinn.jpg',
    description: 'Malibu'
  },
  {
    id: 'malibu-5',
    name: 'SR-1 : East Malibu',
    type: 'highway',
    lat: 34.039722,
    lng: -118.665167,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-204.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1204pedcrossingeastmalibu/sr1204pedcrossingeastmalibu.jpg',
    description: 'Malibu'
  },
  {
    id: 'malibu-6',
    name: 'SR-1 : Carbon Canyon Rd',
    type: 'highway',
    lat: 34.038167,
    lng: -118.650278,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-246.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1246carboncanyonrd/sr1246carboncanyonrd.jpg',
    description: 'Malibu'
  },
  {
    id: 'malibu-7',
    name: 'SR-1 : La Costa',
    type: 'highway',
    lat: 34.037972,
    lng: -118.641861,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-244.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1244lacosta/sr1244lacosta.jpg',
    description: 'PCH'
  },
  {
    id: 'malibu-8',
    name: 'SR-1 : Las Flores',
    type: 'highway',
    lat: 34.036972,
    lng: -118.637028,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-243.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1243lasfloresramblapacifico/sr1243lasfloresramblapacifico.jpg',
    description: 'PCH'
  },
  {
    id: 'malibu-9',
    name: 'SR-1 : Big Rock Dr',
    type: 'highway',
    lat: 34.0375,
    lng: -118.608222,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-239.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1239bigrockdr/sr1239bigrockdr.jpg',
    description: 'PCH'
  },
  {
    id: 'malibu-10',
    name: 'SR-1 : Tuna Canyon Rd',
    type: 'highway',
    lat: 34.039556,
    lng: -118.58975,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-237.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1237tunacanyonrd/sr1237tunacanyonrd.jpg',
    description: 'PCH'
  },
  {
    id: 'malibu-11',
    name: 'SR-1 : Topanga Canyon Rd',
    type: 'highway',
    lat: 34.0402,
    lng: -118.5794,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-236.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1236topangacanyonrd/sr1236topangacanyonrd.jpg',
    description: 'PCH / Topanga'
  },
  {
    id: 'malibu-12',
    name: 'SR-1 : California Incline',
    type: 'landmark',
    lat: 34.0202,
    lng: -118.5068,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-229.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/sr1229californiaincline/sr1229californiaincline.jpg',
    description: 'Santa Monica'
  },
  {
    id: 'malibu-13',
    name: 'I-10 : McClure West (Beach)',
    type: 'highway',
    lat: 34.0115,
    lng: -118.4962,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-101.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i10101mcclurewest/i10101mcclurewest.jpg',
    description: 'Santa Monica'
  },
  {
    id: 'malibu-14',
    name: 'I-10 : McClure East',
    type: 'highway',
    lat: 34.01136,
    lng: -118.49424,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-102.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i10102mcclureeast/i10102mcclureeast.jpg',
    description: 'Santa Monica'
  },
  {
    id: 'malibu-15',
    name: 'I-10 : 20th St (Santa Monica)',
    type: 'highway',
    lat: 34.023,
    lng: -118.4748,
    streamUrl: 'https://wzmedia.dot.ca.gov/D7/CCTV-104.stream/playlist.m3u8',
    posterUrl: 'https://cwwp2.dot.ca.gov/data/d7/cctv/image/i1010420thst/i1010420thst.jpg',
    description: 'Santa Monica'
  }
];

const REGIONS = {
  oakland: {
    name: 'Oakland',
    cameras: OAKLAND_CAMERAS,
    center: { lat: 37.8044, lng: -122.2712 },
    zoom: 12
  },
  community: {
    name: 'Community',
    cameras: COMMUNITY_CAMERAS,
    center: { lat: 37.84, lng: -122.26 },
    zoom: 12
  },
  baybridges: {
    name: 'Bay & Bridges',
    cameras: BAY_BRIDGES_CAMERAS,
    center: { lat: 37.87, lng: -122.38 },
    zoom: 10
  },
  berkeley: {
    name: 'Berkeley',
    cameras: BERKELEY_CAMERAS,
    center: { lat: 37.89, lng: -122.32 },
    zoom: 11
  },
  walnutcreek: {
    name: 'Walnut Creek',
    cameras: WALNUT_CREEK_CAMERAS,
    center: { lat: 37.9352, lng: -122.0565 },
    zoom: 11
  },
  alameda: {
    name: 'Alameda County',
    cameras: ALAMEDA_CAMERAS,
    center: { lat: 37.60, lng: -121.95 },
    zoom: 10
  },
  pleasanton: {
    name: 'Pleasanton',
    cameras: PLEASANTON_CAMERAS,
    center: { lat: 37.67, lng: -121.85 },
    zoom: 11
  },
  albuquerque: {
    name: 'Albuquerque',
    cameras: ALBUQUERQUE_CAMERAS,
    center: { lat: 35.0844, lng: -106.6504 },
    zoom: 11
  },
  losangeles: {
    name: 'Los Angeles',
    cameras: LA_CAMERAS,
    center: { lat: 34.0522, lng: -118.2437 },
    zoom: 10
  },
  sandiego: {
    name: 'San Diego',
    cameras: SD_CAMERAS,
    center: { lat: 32.7157, lng: -117.1611 },
    zoom: 11
  },
  refinery: {
    name: 'Refinery Corridor',
    cameras: REFINERY_CORRIDOR_CAMERAS,
    center: { lat: 38.0, lng: -122.2 },
    zoom: 10
  },
  alertca: {
    name: 'Fire Cameras',
    cameras: [], // Loaded dynamically from API
    center: { lat: 37.8044, lng: -122.2712 }, // Default: Oakland
    zoom: 8,
    isDynamic: true, // Flag for dynamic loading
    apiUrl: 'https://cameras.alertcalifornia.org/public-camera-data/all_cameras-v3.json'
  },
  portland: {
    name: 'Portland',
    cameras: PORTLAND_CAMERAS,
    center: { lat: 45.5152, lng: -122.6784 },
    zoom: 11
  },
  lasvegas: {
    name: 'Las Vegas',
    cameras: LASVEGAS_CAMERAS,
    center: { lat: 36.1699, lng: -115.1398 },
    zoom: 11
  },
  beverlyhills: {
    name: 'Beverly Hills',
    cameras: BEVERLYHILLS_CAMERAS,
    center: { lat: 34.07, lng: -118.40 },
    zoom: 12
  },
  malibu: {
    name: 'Malibu Coast',
    cameras: MALIBU_CAMERAS,
    center: { lat: 34.035, lng: -118.60 },
    zoom: 11
  },
  snow: {
    name: 'Snow / Tahoe',
    cameras: SNOW_CAMERAS,
    center: { lat: 39.2, lng: -120.3 },
    zoom: 10
  },
  waterways: {
    name: 'CA Waterways',
    cameras: WATERWAY_CAMERAS,
    center: { lat: 38.1, lng: -121.6 },
    zoom: 9,
    refreshInterval: 60000 // USGS images update ~every minute
  },
  elkgrove: {
    name: 'Elk Grove',
    cameras: ELKGROVE_CAMERAS,
    center: { lat: 38.41, lng: -121.42 },
    zoom: 12
  },
  sacramento: {
    name: 'Sacramento',
    cameras: SACRAMENTO_CAMERAS,
    center: { lat: 38.58, lng: -121.49 },
    zoom: 11
  },
  santacruz: {
    name: 'Santa Cruz',
    cameras: SANTACRUZ_CAMERAS,
    center: { lat: 36.97, lng: -121.95 },
    zoom: 11
  },
  phoenix: {
    name: 'Phoenix',
    cameras: PHOENIX_CAMERAS,
    center: { lat: 33.45, lng: -112.07 },
    zoom: 11,
    isDynamic: false,
    refreshInterval: 30000 // Refresh images every 30 seconds
  }
};

// Alert California API helper
const ALERTCA_IMAGE_BASE = 'https://cameras.alertcalifornia.org/public-camera-data';

// Default settings
const OAKLAND_CENTER = REGIONS.oakland.center;
const DEFAULT_ZOOM = 12;

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { OAKLAND_CAMERAS, WALNUT_CREEK_CAMERAS, BAY_BRIDGES_CAMERAS, REGIONS, OAKLAND_CENTER, DEFAULT_ZOOM };
}
