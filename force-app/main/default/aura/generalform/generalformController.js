({
	 initAutocomplete: function(component, event, helper) {
        helper.initAutocompleteHelper(component, event);
    },
     getAccidentAddressAutoComplete: function(component, event, helper) {

        console.log("event.keyCode", event.keyCode);
        //var homeAddress = component.get("v.homeAddress");
        var accidentAddress = document.getElementById("AccidentAddress").value;
        console.log('accidentAddress' + accidentAddress);
        console.log(component.get("v.predictionsForAccident").length);
        if (event.keyCode === 13 && component.get("v.predictionsForAccident").length > 0) {
            console.log(component.get("v.predictionsForAccident"));
            var predictions = [];
            predictions = component.get("v.predictionsForAccident");
            if (predictions[0].place_id != undefined && predictions[0].place_id != '') {
                console.log(predictions[0].place_id);
                var searchLookup = component.find("searchLookupForAccident");
                $A.util.addClass(searchLookup, 'slds-combobox-lookup');
                $A.util.removeClass(searchLookup, 'slds-is-open');
                helper.getDetailsForSelectedAccidentPlace(component, predictions[0].place_id);
            }

        } else {
            if (accidentAddress != undefined && accidentAddress.length >= 5) {
                console.log('search address');
                helper.queueAccidentAddressSearch(component, accidentAddress);
            } else {
                // Reset to empty if address is removed 
                var claimApplicationWrapper = component.get('v.claimApplicationWrapper');
                claimApplicationWrapper.claimRecord.CTP_Accident_Co_Ordinates__c = undefined;
                claimApplicationWrapper.claimRecord.CTP_Accident_Postcode__c = undefined;
                claimApplicationWrapper.claimRecord.CTP_Accident_Street_Number__c = undefined;
                claimApplicationWrapper.claimRecord.CTP_Accident_Street__c = undefined;
                claimApplicationWrapper.claimRecord.CTP_Accident_Suburb__c = undefined;
                claimApplicationWrapper.claimRecord.CTP_Accident_State__c = undefined; //DCR-7751
                component.set("v.claimApplicationWrapper", claimApplicationWrapper);

                var searchLookup = component.find("searchLookupForAccident");
                $A.util.addClass(searchLookup, 'slds-combobox-lookup');
                $A.util.removeClass(searchLookup, 'slds-is-open');
            }
        }

    }
})