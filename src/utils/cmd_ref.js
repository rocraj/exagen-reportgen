const cmds = [
    {
    "Header": "5GNR CELL STATUS",		
    "Start Point" : "print $Siteid:Mixed Mode CELL STATUS START",	
    "End Point" : "print $Siteid:Mixed Mode CELL STATUS END"
    },
    {
    "Header": "5GNR RSSI STATUS",		
    "Start Point" : "print $Siteid:MixedMode RSSI ROP BY ROP START",	
    "End Point" : "print $Siteid:MixedMode RSSI ROP BY ROP END"
    },
    {
    "Header": "5GNR Sector Carrier Status",		
    "Start Point" : "print $Siteid:Mixed Mode SECTORCARRIER STATUS START",	
    "End Point" : "print $Siteid:Mixed Mode SECTORCARRIER STATUS END"
    },
    // {
    // "Header": "SDIR STATUS NR ONLY Nodes",		
    // "Start Point" : "print $Siteid:HARDWARE INVENTORY START",	
    // "End Point" : "print $Siteid:HARDWARE INVENTORY END"
    // },
    {
    "Header": "LTE CELL STATUS",		
    "Start Point" : "print $Siteid:EUTRANCELLFDD STATUS START",	
    "End Point" : "print $Siteid:EUTRANCELLFDD STATUS END"
    },
    {
    "Header": "NBIoT CELL STATUS",		
    "Start Point" : "print $Siteid:NBIOTCELL STATUS START",	
    "End Point" : "print $Siteid:NBIOTCELL STATUS END"
    },
    {
    "Header": "ALARMS",		
    "Start Point" : "print $Siteid:ALARM STATUS START",	
    "End Point" : "print $Siteid:ALARM STATUS END"
    },
    {
    "Header": "RSSI ROP by ROP",		
    "Start Point" : "print $Siteid:RSSI ROP BY ROP START",	
    "End Point" : "print $Siteid:RSSI ROP BY ROP END"
    },
    {
    "Header": "LTE ANTENNANEARUNIT",		
    "Start Point" : "print $Siteid:ANTENNANEARUNIT STATUS START",	
    "End Point" : "print $Siteid:ANTENNANEARUNIT STATUS END"
    },
    {
    "Header": "LTE SECTORCARRIER",		
    "Start Point" : "print $Siteid:SECTORCARRIER STATUS START",	
    "End Point" : "print $Siteid:SECTORCARRIER STATUS END"
    },
    // {
    // "Header": "SDIR STATUS LTE, MMBB & TMBB Nodes",		
    // "Start Point" : "print $Siteid:HARDWARE INVENTORY START",	
    // "End Point" : "print $Siteid:HARDWARE INVENTORY END"
    // },
    {
    "Header": "EXTERNAL ALARM SETTING",		
    "Start Point" : "print $Siteid:EXTERNAL ALARM SETTING START",	
    "End Point" : "print $Siteid:EXTERNAL ALARM SETTING END"
    },
    {
    "Header": "S1(MME) Status",		
    "Start Point" : "print $Siteid:MME STATUS START",	
    "End Point" : "print $Siteid:MME STATUS END"
    },
    {
    "Header": "X2 LINK STATUS START",		
    "Start Point" : "print $Siteid:X2 LINK STATUS START",	
    "End Point" : "print $Siteid:X2 LINK STATUS END"
    },
]

export default cmds;