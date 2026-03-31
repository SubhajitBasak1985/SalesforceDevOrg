({
	doInit : function(component, event, helper) {
        var key = component.get("v.key");
        var map = component.get("v.map");
        console.log('@@@map-> '+JSON.stringify(map));
        // set the values of map to the value attribute	
        // to get map values in lightning component use "map[key]" syntax. 
        component.set("v.value" , map[key]);
        $A.createComponent(
                        "c:trailheadCustomAccordian",
                        {
                            "header" : key,
                            "expand" : map[key],
                            "openBody": component.get("v.onOF"),
                            "type": component.get("v.type")
                        },
                        function(newCmp, status, errorMessage){
                            //Add the new button to the body array
                            if (status === "SUCCESS") {
                                var body = component.get("v.body");
                                body.push(newCmp);
                                component.set("v.body", body);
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
	},
})