({
    ToggleExpandCollapseHandler : function(component,event) {
        console.log("In ToggleExpandCollapseHandler");
        var header = component.get("v.header");
        var expand = component.get("v.expand");
        var existingText = component.get("v.expand_collapse_text");
        var container = component.find("makeContainerCollapsable");
        var plus = component.find("plus");
        var dash = component.find("dash");
        console.log("In existingText"+ existingText);
        console.log("In header"+ header);
        console.log("In expand"+ expand);
        console.log("In container"+ container);
        var emptyBody = [];
        component.set("v.body", emptyBody);
        if(existingText ==="[-]")
        {
            component.set("v.expand_collapse_text","[+]");
            $A.util.removeClass(container,'show');
            $A.util.addClass(container,'hide');
            
            $A.util.removeClass(plus,'icon-hide');
            $A.util.addClass(plus,'icon-show');
            
            $A.util.removeClass(dash,'icon-show');
            $A.util.addClass(dash,'icon-hide');
        }
        else
        {
            console.log("In else Portion");
            component.set("v.expand_collapse_text","[-]");
            
            $A.createComponent(
                "c:trailheadAccordionBody",
                {
                    "headerAtt": component.get("v.header"),
                    "tabNameAtt": component.get("v.tabName")
                    
                },
                function(newCmp, status, errorMessage){
                    //Add the new button to the body array
                    if (status === "SUCCESS") {
                         console.log('@@@status->'+status);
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
            
            $A.util.removeClass(container,'hide');
            $A.util.addClass(container,'show');
            
            $A.util.removeClass(plus,'icon-show');
            $A.util.addClass(plus,'icon-hide');
            
            $A.util.removeClass(dash,'icon-hide');
            $A.util.addClass(dash,'icon-show');
        }
    }
})