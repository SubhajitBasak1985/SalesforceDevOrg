({
	ToggleExpandCollapse : function(component, event, helper) {
		console.log("In ToggleExpandCollapse");
        var cmpEvent = component.getEvent("cmpEvent");
        cmpEvent.setParams({
            "expandOnly" : component.get("v.header")
         });
        cmpEvent.fire();
        helper.ToggleExpandCollapseHandler(component,event);
	},
    handleApplicationEvent : function(component, event, helper) {
        var header = component.get("v.header");
        console.log("In header==>"+ header);
        var expandOnly = event.getParam("expandOnly");
        console.log("In expandOnly==>"+ expandOnly);
        var plus = component.find("plus");
        var dash = component.find("dash");
        
        if(header==expandOnly)
        {
            component.set("v.openBody",true);
        }
        else
        {
            component.set("v.openBody",false);
            component.set("v.expand_collapse_text","[+]");
            
            $A.util.removeClass(plus,'icon-hide');
            $A.util.addClass(plus,'icon-show');
            
            $A.util.removeClass(dash,'icon-show');
            $A.util.addClass(dash,'icon-hide');
        }
            
    }
   
})