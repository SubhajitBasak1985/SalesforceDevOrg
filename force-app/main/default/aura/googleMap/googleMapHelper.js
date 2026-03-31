({
   //Added for Rel 2.1 DCR-9898-Start
    addMarker:function(component, event, helper,map,lat,lng){
        console.log("<<<<lat and Long>>>",lat,lng)
        var marker =new L.marker(new L.LatLng(lat, lng),{draggable:'true',name:'googleMapMarker'});
        var isExist = false;
        var markerLayers =[];
        try{
            map.eachLayer(function (layer) { 
            markerLayers.push(layer);
        });
        for(var cnt=0;cnt<markerLayers.length; cnt++){
            if(markerLayers[cnt].options.name == 'googleMapMarker'){
                isExist = true;
            } 
        }
        
        if(!isExist){
            marker.on('drag', function(e) {
                console.log('marker drag event');
            });
            marker.on('dragstart', function(e) {
                console.log('marker dragstart event');
                
            });
            marker.on('dragend', function(e) {
                console.log('e>>>',e);
                var marker = e.target;
                var position = marker.getLatLng();
                //marker.setLatLng(new L.LatLng(position.lat, position.lng),{draggable:'true'});
                console.log('position>>>',position);
                var lat = parseFloat(e.target.getLatLng().lat);
                var lng= parseFloat(e.target.getLatLng().lng);
                console.log('marker dragend event>>>>lat>>>',lat,"<<<<lng>>>>",lng);
                jQuery.ajax({ url:'https://maps.googleapis.com/maps/api/geocode/json?latlng='+lat+','+lng+'&key='+ $A.get('$Label.c.Google_API_Key'),
                             success: function(data){
                               console.log('data results>>>',data.results[0]);
                               var accidentAddress = data.results[0].formatted_address;
                                 component.set('v.addressResult',data.results[0]);
                                component.set('v.accidentPinAddress',accidentAddress);
                               console.log('data>>>',data.results[0].address_components);

                                 component.set('v.coordinates',lat+' '+lng);
                               for(var i = 0; i < data.results[0].address_components.length; i++){
                                     for(var j = 0; j < data.results[0].address_components[i].types.length; j++){
                                          if(data.results[0].address_components[i].types[j] == 'administrative_area_level_1'){
                                              var state= data.results[0].address_components[i].short_name;
                                              if(state != 'NSW'){
                                                  this.removeClass(component, "NSWMap", "slds-hidden");
                          						  this.addClass(component, "NSWMapError", "slds-hidden");
                                              }
                                                 break;
                                          }
                                       
                                     }
                                     
                                 }
                                
                             }
                }); 
                  component.set('v.isPinAddress',true);
                              });
               
                map.addLayer(marker); 
            }
        }catch(gmapErr){
            console.log("Exception Occurred in Google Maps on initialize: :",gmapErr);
        }
          
		},
       //Added for Rel 2.1 DCR-9898-End 
       
                handleMap : function(component, event, helper) {
                var lat = component.get("v.latitude");
                var lng = component.get("v.longitude");
                var inOut = component.get("v.insideOutside");
                console.log('lat and lng----'+lat+'---'+lng)
                console.log(inOut);
                lat = parseFloat(lat);
                lng= parseFloat(lng);
                
                console.log('passed lat and long',document.getElementById('map'));
                setTimeout(function() {
                    
                    if((lat==0 && lng== 0) || lat=='undefined' || lng=='undefined'){
                        
                        //initially for NSW, Australia
                        document.getElementById('mapContain').innerHTML = "<div style='height:400px;width:100%' class='map' id='map'>  </div>"; 
                        var map = L.map('map').setView([-33.88119280000001,151.2056381],13);
                         
                       L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
                      {
                          minZoom: 0.5,
                          maxZoom:10,
                      }).addTo(map); 
    				  
                        helper.addMarker(component, event, helper, map,-33.88119280000001,151.2056381);  //Added for Rel 2.1 DCR-9898
                        //map.invalidateSize();
                    }else if (inOut=='inside' && (lat!=0 && lng!= 0)){
                        
                        console.log('passed lat and long   ',document.getElementById('map'));
                        if(document.getElementById('map')!=null){
                            document.getElementById('map').remove();
                            
                        }
                        
                        document.getElementById('mapContain').innerHTML = "<div style='height:400px;width:100%;' class='map' id='map'>  </div>";
                        
                        var map = L.map('map').setView([lat,lng], 14);    
                        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
                                    {
                                        //attribution: 'Tiles © Esri'
                                    }).addTo(map);
                        
                      
          
          helper.addMarker(component, event, helper, map,lat,lng);	//Added for Rel 2.1 DCR-9898
          
          map.panTo(new L.LatLng(lat, lng)) 						//Added for Rel 2.1 DCR-9898
          
      }else if(inOut=='outside' && (lat!=0 && lng!= 0)){
          if(document.getElementById('map')!=null){
              document.getElementById('map').remove();
          }
          document.getElementById('mapContain').innerHTML = "<div style='height:400px;width:100%;' class='map' id='map'>  </div>"; 
          var map = L.map('map',{zoomControl:false},{doubleClickZoom:false},{dragging:true},{zoomAnimation:false}).setView([-31.840233, 145.612793],0.7);
          
          
          L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
                      {
                          minZoom: 0.5,
                          maxZoom: 1,
                      }).addTo(map);
          
          var SouthWest = map.getBounds().getSouthWest();
          var NorthEast = map.getBounds().getNorthEast();
          var NorthWest = map.getBounds().getNorthWest();
          var SouthEast = map.getBounds().getSouthEast();
          
          var area = [
              [NorthWest,NorthEast,SouthEast,SouthWest], // outer ring
              
              [[-37.5050765707,140.999279036], [-37.5050765707,159.105430341], [-28.1570205549,159.105430341], [-28.1570205549,140.999279036], [-37.5050765707,140.999279036]] // hole
          ];
          
          L.polygon(area,{color:'grey',opacity:.6}).addTo(map); 
          helper.addMarker(component, event, helper, map,lat,lng); //Added for Rel 2.1 DCR-9898
      }
              
        
        
    },1000);      
            }
        })