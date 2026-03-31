({
    doInit: function(component, event, helper) {
        var headerlist = ["Start with the Basics", "Optimize Your Implementation","Develop and Maintain Your Implementation"];
        component.set("v.accordianList",headerlist);
      
        for(var key in headerlist)
        {
         
            $A.createComponent(
                "c:trailheadCustomAccordian",
                {
                   "header": headerlist[key],
                    "tabName" : "Sales"
                },
                function(newCmp, status, errorMessage){
                    //Add the new button to the body array
                    if (status === "SUCCESS") {
                        var body = component.get("v.salesBody");
                        body.push(newCmp);
                        component.set("v.salesBody", body);
                    }
                    else if (status === "INCOMPLETE") {
                        console.log("No response from server or client is offline.")
                        // Show offline error
                    }
                        else if (status === "ERROR") {
                            console.log("Error: " + errorMessage);
                            // Show error message
                        }
                }
            );
        }
    },
    switchTab : function(component, event, helper) {
        console.log("In switchTab");
        helper.switchTabHandler(component, event);
    },
    handleComponentEvent: function(component, event, helper) {
        console.log("In handleComponentEvent");
        helper.handleComponentEventHelper(component,event);
    }
})