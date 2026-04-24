
/*	Author: Brandon Durham
----------------------------------------*/

/*	Google map setup
----------------------------------------*/
var austin = new google.maps.LatLng(-37.820759,145.138349),
	user_location,
	map,
	directionsDisplay,
	directionsService = new google.maps.DirectionsService();

function initMap() {

	var here_a = new google.maps.MarkerImage("http://www.adlucent.com/careers/images/you-are-here-a.png", null, null, new google.maps.Point(5,67), new google.maps.Size(108,95));
	var here_b = new google.maps.MarkerImage("../img/here.png", null, null, new google.maps.Point(99,91), new google.maps.Size(104,96));
	var here_c = new google.maps.MarkerImage("http://www.adlucent.com/careers/images/you-are-here-c.png", null, null, new google.maps.Point(99,91), new google.maps.Size(104,96));

	/* directionsDisplay = new google.maps.DirectionsRenderer({
		polylineOptions: {
			strokeColor: 'rgb(255,203,0)',
			strokeWeight: 5
		},
		markerOptions: {
			visible: false
		}
	});
*/
	var myOptions = {
		scrollwheel: false,
		mapTypeControl: false,
		panControl: false,
		zoomControl: false,
		scaleControl: false,
		overviewMapControl: false,
		streetViewControl: false,
		zoom: 15,
		mapTypeId: google.maps.MapTypeId.ROADMAP,
		center: austin
	};
	map = new google.maps.Map(document.getElementById("map-canvas"), myOptions);

	// style map
	var map_color = [{ featureType: "all", elementType: "all", stylers: [{ hue: "#134074" }, { saturation: -20 }, { gamma: 1 }, { visibility: "on" }, { lightness: 30 }, { invert_lightness: false }]}],
		styledMapOptions = { name: "adlucent" },
		maptype = new google.maps.StyledMapType(map_color, styledMapOptions);
		map.mapTypes.set('adlucent', maptype);
		map.setMapTypeId('adlucent');

       var myLatLng = new google.maps.LatLng(-33.890542, 151.274856);
       var beachMarker = new google.maps.marker.AdvancedMarkerElement({
           position: austin,
           map: map,
           icon: here_b
       });

       
	// streetview
    
	var panoramaOptions = {
		position: austin,
		addressControlOptions: {
		  position: google.maps.ControlPosition.BOTTOM_CENTER
		},
               scrollwheel: false,
		linksControl: false,
		panControl: false,
		scaleControl: false,
		zoomControlOptions: {
		  style: google.maps.ZoomControlStyle.SMALL
		},
		pov: {
          heading: 100, /* North */
          pitch: 0, /* Look down at angle 40deg */
          zoom: 1
      },
		enableCloseButton: false
	  };
	var panorama = new  google.maps.StreetViewPanorama(document.getElementById('streetview'),panoramaOptions);
	map.setStreetView(panorama);


	// locate user
	/* if (google.loader.ClientLocation) {
		user_location = new google.maps.LatLng(google.loader.ClientLocation.latitude, google.loader.ClientLocation.longitude);
		// draw line
		calcRoute(user_location);
		var home = new google.maps.Marker({
			position: austin,
			map: map,
			icon: here_b
		});
		var user = new google.maps.Marker({
			position: user_location,
			map: map,
			icon: here_a
		});
		directionsDisplay.setMap(map);
	}
	else {
		var home = new google.maps.Marker({
			position: austin,
			map: map,
			icon: here_c
		});
	}*/
}

function calcRoute(start) {
	var start = start;
	var end = austin;
	var request = {
		origin:start,
		destination:end,
		travelMode: google.maps.DirectionsTravelMode.DRIVING
	};
	directionsService.route(request, function(response, status) {
		if (status == google.maps.DirectionsStatus.OK) {
			directionsDisplay.setDirections(response);
			var route = response.routes[0];
			for (var i = 0; i < route.legs.length; i++) {
				var distance = route.legs[i].distance.text;
			}
		}
	});
}

function getFormattedLocation() {
	if (google.loader.ClientLocation.address.country_code == "A" && google.loader.ClientLocation.address.region) {
		return google.loader.ClientLocation.address.city + ", " + google.loader.ClientLocation.address.region.toUpperCase();
	} else {
		return  google.loader.ClientLocation.address.city + ", " + google.loader.ClientLocation.address.country_code;
	}
}

window.onload=initMap;