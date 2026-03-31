({
	initAutocompleteHelper: function(component, event, helper) {
        // Create the autocomplete object, restricting the search to geographical
        // location types.
        console.log("initAutocompleteHelper called");
        var autocomplete = component.get("v.autocomplete");
        var autocompleteElement = document.getElementById('autocomplete');
        var options = {types: ['geocode']};
        console.log("autocompleteElement: " + autocompleteElement);
        //autocomplete = new google.maps.places.Autocomplete(autocompleteElement);
		component.set("v.autocomplete", autocomplete);
        console.log("initAutocompleteHelper: " + component.get("v.autocomplete"));
        // When the user selects an address from the dropdown, populate the address
        // fields in the form.
       // autocomplete.addListener('place_changed', fillInAddress);
    },
    
     getDetailsForSelectedAccidentPlace : function(component, placeId){
        console.log('in helper, dropdown should be hidden');
        var action = component.get("c.getSelectedPlaceDetails");
        action.setParams({
            "placeId" : placeId,
        });
        action.setCallback(this,function(response){
           var state = response.getState();
            console.log("state while fetching place details",state);
            if(state === "SUCCESS"){
                console.log("place details are==>");
                console.log(response.getReturnValue());
                 var placeDetails = JSON.parse(response.getReturnValue());
                console.log('geolemtry coordinates');
               
                console.log(placeDetails.result.geometry);
                
                
                this.handleResponseForAccidentDetails(component,response.getReturnValue());
            }
        });
        $A.enqueueAction(action);
    },
    
     queueAccidentAddressSearch : function(component, searchPhrase){
    	var timer_active = component.get("v.timer_active");
    	if (timer_active) {
    		component.set("v.queue_api", true);
    	} else {
			component.set("v.timer_active", true);
			component.set("v.queue_api", false);
			setTimeout(this.timerFunctionAccident, 1000, component, searchPhrase, this);
			this.searchForAccidentAddress(component, searchPhrase);
		}
    },
    
    timerFunctionAccident : function(component, searchPhrase, reference){
    	component.set("v.timer_active", false);
    	var queue_api = component.get("v.queue_api");
    	if (queue_api) {
    		console.log("queued call for search");
    		reference.queueAddressSearch(component, searchPhrase);
    	}
    },
    searchForAccidentAddress : function(component, searchPhrase){
        console.log('inside helper');
        var action = component.get("c.getAddressAutoCompleteForAccidentLoc");//DCR-9502
        console.log('action found');
        action.setParams({
            "searchPhrase" : searchPhrase,
        });
        action.setCallback(this, function(response){
            var state = response.getState();
            console.log("state is ==>",state);
            if(state === "SUCCESS"){
                var searchLookup = component.find("searchLookupForAccident");
                $A.util.addClass(searchLookup, 'slds-is-open');
        		$A.util.removeClass(searchLookup, 'slds-combobox-lookup');
                console.log("callout successful.");
                var predictionsForAccident = JSON.parse(response.getReturnValue());
                component.set("v.predictionsForAccident",predictionsForAccident);
                //console.log("parsed predictions are-->",JSON.parse(response.getReturnValue()));
            }
        });
        $A.enqueueAction(action);
        console.log('action enqueued');
    },
})