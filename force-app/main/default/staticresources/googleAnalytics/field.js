function retrieveFieldDetail(host,sessionid,metadatatypedetail,isCustonField,bypassObject,includeManagedPackage){
        
		var binding = new XMLHttpRequest(); 
		
		var request =
			"<?xml version=\"1.0\" encoding=\"UTF-8\"?> " + 
			 "<env:Envelope xmlns:env=\"http://schemas.xmlsoap.org/soap/envelope/\" xmlns:xsd=\"http://www.w3.org/2001/XMLSchema\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"> " + 
			 "  <env:Header> " + 
			 "    <SessionHeader xmlns=\"http://soap.sforce.com/2006/04/metadata\"> " + 
			"      <sessionId>"+sessionid+"</sessionId> " + 
			 "    </SessionHeader> " + 
			 "  </env:Header> " + 
			 "  <env:Body> " + 
			 "    <listMetadata xmlns=\"http://soap.sforce.com/2006/04/metadata\"> " + 
			 "      <queries> " + 
			 "        <folder /> " + 
			 "        <type>"+metadatatypedetail+"</type> " + 
			 "      </queries> " + 
			 "      <asOfVersion>35.0</asOfVersion> " + 
			 "    </listMetadata> " + 
			 "  </env:Body> " + 
			 "</env:Envelope> ";
		
		  binding.open('POST', 'https://'+window.location.host+'/services/Soap/m/31.0');
		  binding.setRequestHeader('SOAPAction','""');
		  binding.setRequestHeader('Content-Type', 'text/xml');
		   binding.onreadystatechange =
		         function() {
			   //console.log(this);
		            if(this.readyState==4) {
		                //sendRequest=false;
		            try{  
		            	var parser = new DOMParser(); 
		                //console.log(this.response);
		                var doc  = parser.parseFromString(this.response, 'text/xml');
		                var results = doc.getElementsByTagName('result');
		                var lst=[];
		               // console.log($('.objctIdDetail').val()); 
		                var objectDetailLength=$('.objctIdDetail').val()==null || $('.objctIdDetail').val()===undefined?0:$('.objctIdDetail').val().length;
		                var objectarray=getSelectedObjectDetail();
		               // var objectArray=new RegExp($('.objctIdDetail').val().join("@#"));
		                
		                for(var xmlindex = 0; xmlindex < results.length; xmlindex++){
		                	  var manageableState=null;
		                	 
		                	   if(results[xmlindex].getElementsByTagName('manageableState').item(0)!=null){
		                		   manageableState=results[xmlindex].getElementsByTagName('manageableState').item(0).innerHTML;
		                	   }
		                	  
		                	  var nameSpace=null; 
		                	  if(results[xmlindex].getElementsByTagName('namespacePrefix').item(0)!=null){
		                		  nameSpace=results[xmlindex].getElementsByTagName('namespacePrefix').item(0).innerHTML;
		                	  }
		                	  var objectName=results[xmlindex].getElementsByTagName('fullName').item(0).innerHTML;
		                	  objectName=objectName.substring(0,objectName.indexOf('.'));
		                	   
		                	 if(bypassObject || isSelectedObject(objectName,objectarray) || objectDetailLength==0){
		                	  if(nameSpace==null || nameSpace=='' || manageableState=='' || (manageableState!='released' && manageableState!='installed') || includeManagedPackage ){
		                	    lst.push(getFieldObejectWrp(results[xmlindex]));
		                	  }
		                	 }
		                }
		                
		                downloadCustomFieldUpdateDetailAction2(JSON.stringify(lst),metadatatypedetail,isCustonField);
		                this.response='';
		                lst=[];
		                results=[];
		            }catch(e){  
		              alert(e);
		              hideOverLay();
		            }
		           }
		        }
		    binding.send(request);

		 }
  function getSelectedObjectDetail(){
	  var objectarray= $('.objctIdDetail').val()==null?[]:$('.objctIdDetail').val();
	  if(objectarray!==undefined && objectarray.length>0){
		  $.each(objectarray, function(i,v){
		       var inF =(v.toLowerCase()=='task' || v.toLowerCase()=='event')?true:false;
		       if(inF){
		    	     objectarray[i] = 'Activity';
		       }
		    });
	  }
	 
	  return objectarray;
  }

 function isSelectedObject(strNode,objectarray){
	if($.inArray(strNode,objectarray)>-1 || $.inArray(strNode.toLowerCase(),objectarray)>-1){
		return true;
	}
	
	return false;
}

function getFieldObejectWrp(node){
	return {
			createdById:node.getElementsByTagName('createdById').item(0).innerHTML,
		    createdByName:node.getElementsByTagName('createdByName').item(0).innerHTML,
		    createdDate:node.getElementsByTagName('createdDate').item(0).innerHTML,
		    fileName:unescape(node.getElementsByTagName('fileName').item(0).innerHTML),
		    fullName:unescape(node.getElementsByTagName('fullName').item(0).innerHTML),
		    id:node.getElementsByTagName('id').item(0).innerHTML,
		    lastModifiedById:node.getElementsByTagName('lastModifiedById').item(0).innerHTML,
		    lastModifiedByName:node.getElementsByTagName('lastModifiedByName').item(0).innerHTML,
		    lastModifiedDate:node.getElementsByTagName('lastModifiedDate').item(0).innerHTML,
		    manageableState:node.getElementsByTagName('manageableState').item(0)!=null?node.getElementsByTagName('manageableState').item(0).innerHTML:'',
		    namespacePrefix:node.getElementsByTagName('namespacePrefix').item(0)!=null?node.getElementsByTagName('namespacePrefix').item(0).innerHTML:''
		    //type_x:node.getElementsByTagName('type_x').item(0).innerHTML		
	   }
}
	

