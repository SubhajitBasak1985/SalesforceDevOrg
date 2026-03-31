function createRemoteSite(host,sessionid,remoteSiteName)
{
    // Disable button
    //document.getElementById('createremotesitebtn').disabled = true;
    // Calls the Metdata API from JavaScript to create the Remote Site Setting to permit Apex callouts
    var binding = new XMLHttpRequest();
    var request =
        '<?xml version="1.0" encoding="utf-8"?>' +
        '<env:Envelope xmlns:env="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">'+
            '<env:Header>' +
                '<SessionHeader xmlns="http://soap.sforce.com/2006/04/metadata">' +
                    '<sessionId>'+sessionid+'</sessionId>' +
                '</SessionHeader>' +
            '</env:Header>' +
            '<env:Body>' +
                '<createMetadata xmlns="http://soap.sforce.com/2006/04/metadata">' +
                    '<metadata xsi:type="RemoteSiteSetting">' +
                        '<fullName>'+remoteSiteName+'</fullName>' +
                        '<description>Metadata API Remote Site Setting for CWB Tool</description>' +
                        '<disableProtocolSecurity>false</disableProtocolSecurity>' +
                        '<isActive>true</isActive>' +
                        '<url>'+host+'</url>' +
                    '</metadata>' +
                '</createMetadata>' +
            '</env:Body>' +
        '</env:Envelope>';
    
    binding.open('POST', 'https://'+window.location.host+'/services/Soap/m/31.0');
    binding.setRequestHeader('SOAPAction','""');
    binding.setRequestHeader('Content-Type', 'text/xml');
    binding.onreadystatechange =
        function() {
            if(this.readyState==4) {
                var parser = new DOMParser();
                var doc  = parser.parseFromString(this.response, 'application/xml');
                var errors = doc.getElementsByTagName('errors');
                var messageText = '';
                for(var errorIdx = 0; errorIdx < errors.length; errorIdx++)
                    messageText+= errors.item(errorIdx).getElementsByTagName('message').item(0).innerHTML + '\n';//alert(messageText+remoteSiteName);
                displayRemoteSiteResponse(messageText);
            }
        }
    binding.send(request);
}