({
    switchTabHandler : function(component, event) {
        console.log("In switchTabHandler");
        var tabId = event.target.id;
        //var tabId = event.getSource();
        var salesLi = component.find("salesId");
        var serviceLi = component.find("serviceId");
        var communityLi = component.find("communityId");
        var tabContentSalesDiv = component.find("tab-default-1");
        var tabContentServiceDiv = component.find("tab-default-2");
        var tabContentCommunityDiv = component.find("tab-default-3");
        console.log("@@@tabId -->"+tabId);
        
        if(tabId=="salesId" || tabId=="tab-default-1__item" )
        {
            console.log("@@@tabId -->salesId or tab-default-1__item");
            var emptyArray =[];
            component.set("v.salesBody", emptyArray);
            if($A.util.hasClass(serviceLi, "activeTab"))
                $A.util.removeClass(serviceLi,'activeTab');
            if($A.util.hasClass(communityLi, "activeTab"))
                $A.util.removeClass(communityLi,'activeTab');
            if(!$A.util.hasClass(communityLi, "activeTab"))
                $A.util.addClass(salesLi,'activeTab');
            
            if(!$A.util.hasClass(tabContentSalesDiv, "slds-show"))
            {
                $A.util.addClass(tabContentSalesDiv,'slds-show'); 
                $A.util.removeClass(tabContentSalesDiv,'slds-hide'); 
            }
            
            if($A.util.hasClass(tabContentServiceDiv, "slds-show"))
            {
                $A.util.removeClass(tabContentServiceDiv,'slds-show');
                $A.util.addClass(tabContentServiceDiv,'slds-hide'); 
            }
            
            if($A.util.hasClass(tabContentCommunityDiv, "slds-show"))
            {
                $A.util.removeClass(tabContentCommunityDiv,'slds-show'); 
                $A.util.addClass(tabContentCommunityDiv,'slds-hide');
            }
            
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
            
        }
        else if(tabId=="serviceId" || tabId=="tab-default-2__item")
        {
            console.log("@@@tabId -->serviceId or tab-default-2__item");
            var emptyArray =[];
            component.set("v.serviceBody", emptyArray);
            if($A.util.hasClass(salesLi, "activeTab"))
                $A.util.removeClass(salesLi,'activeTab');
            if($A.util.hasClass(communityLi, "activeTab"))
                $A.util.removeClass(communityLi,'activeTab');
            if(!$A.util.hasClass(serviceLi, "activeTab"))
                $A.util.addClass(serviceLi,'activeTab');
            
            if($A.util.hasClass(tabContentSalesDiv, "slds-show"))
            {
                $A.util.addClass(tabContentSalesDiv,'slds-hide'); 
                $A.util.removeClass(tabContentSalesDiv,'slds-show'); 
            }
            
            if(!$A.util.hasClass(tabContentServiceDiv, "slds-show"))
            {
                $A.util.removeClass(tabContentServiceDiv,'slds-hide');
                $A.util.addClass(tabContentServiceDiv,'slds-show'); 
            }
            
            if($A.util.hasClass(tabContentCommunityDiv, "slds-show"))
            {
                $A.util.addClass(tabContentCommunityDiv,'slds-hide'); 
                $A.util.removeClass(tabContentCommunityDiv,'slds-show'); 
            }
            
            var headerlist = ["Start with the Basics", "Drive Adoption","Import and Manage Your Data"];
            component.set("v.accordianList",headerlist);
            
            for(var key in headerlist)
            {
                
                
                $A.createComponent(
                    "c:trailheadCustomAccordian",
                    {
                       "header": headerlist[key],
                        "tabName" : "Service"
                    },
                    function(newCmp, status, errorMessage){
                        //Add the new button to the body array
                        if (status === "SUCCESS") {
                            var body = component.get("v.serviceBody");
                            body.push(newCmp);
                            component.set("v.serviceBody", body);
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
        }
            else
            {
                console.log("@@@tabId -->communityId or tab-default-3__item");
                var emptyArray =[];
                component.set("v.communityBody", emptyArray);
                if($A.util.hasClass(salesLi, "activeTab"))
                    $A.util.removeClass(salesLi,'activeTab');
                if($A.util.hasClass(serviceLi, "activeTab"))
                    $A.util.removeClass(serviceLi,'activeTab');
                if(!$A.util.hasClass(communityLi, "activeTab"))
                    $A.util.addClass(communityLi,'activeTab');
                
                if($A.util.hasClass(tabContentSalesDiv, "slds-show"))
                {
                    $A.util.addClass(tabContentSalesDiv,'slds-hide'); 
                    $A.util.removeClass(tabContentSalesDiv,'slds-show'); 
                }
                
                if($A.util.hasClass(tabContentServiceDiv, "slds-show"))
                {
                    $A.util.addClass(tabContentServiceDiv,'slds-hide'); 
                    $A.util.removeClass(tabContentServiceDiv,'slds-show');  
                }
                
                if(!$A.util.hasClass(tabContentCommunityDiv, "slds-show"))
                {
                    $A.util.addClass(tabContentCommunityDiv,'slds-show'); 
                    $A.util.removeClass(tabContentCommunityDiv,'slds-hide'); 
                }
                var headerlist = ["Start with the Basics", "Optimize Your Implementation","Develop and Maintain Your Implementation"];
                component.set("v.accordianList",headerlist);
                
                for(var key in headerlist)
                {
                    
                    
                    $A.createComponent(
                        "c:trailheadCustomAccordian",
                        {
                           "header": headerlist[key],
                            "tabName" : "Community"
                        },
                        function(newCmp, status, errorMessage){
                            //Add the new button to the body array
                            if (status === "SUCCESS") {
                                var body = component.get("v.communityBody");
                                body.push(newCmp);
                                component.set("v.communityBody", body);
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
            }
    },
    handleComponentEventHelper: function(component,event) {
        console.log("In handleComponentEventHelper");
        var expandOnly = event.getParam("expandOnly");
        var appEvent = $A.get("e.c:trailheadApplicationEvent");
        appEvent.setParams({
            "expandOnly" : expandOnly,
         });
        appEvent.fire();
       
        
    }
})