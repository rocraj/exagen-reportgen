// Each command can specify simple per-level parser names and optional remark for edge cases.
// If omitted, level1 defaults to 'level1' parser (semicolon-table with MO header and siteID prompt).
const cmds = [
    {
    "Header": "5GNR CELL STATUS",		
    "Start Point" : "print $Siteid:Mixed Mode CELL STATUS START",	
    "End Point" : "print $Siteid:Mixed Mode CELL STATUS END",
    "level": 'level1'
    },
   
    {
    "Header": "5GNR RSSI STATUS",		
    "Start Point" : "print $Siteid:MixedMode RSSI ROP BY ROP START",	
    "End Point" : "print $Siteid:MixedMode RSSI ROP BY ROP END",
    "level": 'level1',
    "remark": 'has date'
    },
    {
    "Header": "5GNR Sector Carrier Status",		
    "Start Point" : "print $Siteid:Mixed Mode SECTORCARRIER STATUS START",	
    "End Point" : "print $Siteid:Mixed Mode SECTORCARRIER STATUS END",
    "level": 'level1'
    },
    // {
    // "Header": "SDIR STATUS NR ONLY Nodes",		
    // "Start Point" : "print $Siteid:HARDWARE INVENTORY START",	
    // "End Point" : "print $Siteid:HARDWARE INVENTORY END",
    // "level": 'level1'
    // },
    {
    "Header": "5GNR RADIO",
    "Start Point": "print $Siteid:RRU STATUS START",
    "End Point": "print $Siteid:RRU STATUS END",
    "level": 'level2',
    "req_fields": ["SiteID", "MO", "operationalState", "administrativeState", "productName", "serialNumber", "STATUS"]
    },
    {
    "Header": "5GNR RILINK",
    "Start Point": "print $Siteid:RILINK STATUS START",
    "End Point": "print $Siteid:RILINK STATUS END",
    "level": 'level2',
    "req_fields": ["SiteID", "MO", "operationalState", "riPortRef1", "riPortRef2", "STATUS"]
    },
    {
    "Header": "LTE CELL STATUS",		
    "Start Point" : "print $Siteid:EUTRANCELLFDD STATUS START",	
    "End Point" : "print $Siteid:EUTRANCELLFDD STATUS END",
    "level": 'level1'
    },
    {
    "Header": "NBIoT CELL STATUS",		
    "Start Point" : "print $Siteid:NBIOTCELL STATUS START",	
    "End Point" : "print $Siteid:NBIOTCELL STATUS END",
    "level": 'level1'
    },
    {
    "Header": "ALARMS",		
    "Start Point" : "print $Siteid:ALARM STATUS START",	
    "End Point" : "print $Siteid:ALARM STATUS END",
    "level": 'level1'
    },
    {
    "Header": "RSSI ROP by ROP",		
    "Start Point" : "print $Siteid:RSSI ROP BY ROP START",	
    "End Point" : "print $Siteid:RSSI ROP BY ROP END",
    "level": 'level1'
    },
    {
    "Header": "LTE ANTENNANEARUNIT",		
    "Start Point" : "print $Siteid:ANTENNANEARUNIT STATUS START",	
    "End Point" : "print $Siteid:ANTENNANEARUNIT STATUS END",
    "level": 'level1'
    },
    {
    "Header": "LTE SECTORCARRIER",		
    "Start Point" : "print $Siteid:SECTORCARRIER STATUS START",	
    "End Point" : "print $Siteid:SECTORCARRIER STATUS END",
    "level": 'level1'
    },
    // {
    // "Header": "SDIR STATUS LTE, MMBB & TMBB Nodes",		
    // "Start Point" : "print $Siteid:HARDWARE INVENTORY START",	
    // "End Point" : "print $Siteid:HARDWARE INVENTORY END",
    // "level": 'level1'
    // },
    {
    "Header": "4G LTE RADIO",
    "Start Point": "print $Siteid:RRU STATUS START",
    "End Point": "print $Siteid:RRU STATUS END",
    "level": 'level2',
    "req_fields": ["SiteID", "MO", "operationalState", "administrativeState", "productName", "serialNumber", "STATUS"]
    },
    {
    "Header": "4G LTE RILINK",
    "Start Point": "print $Siteid:RILINK STATUS START",
    "End Point": "print $Siteid:RILINK STATUS END",
    "level": 'level2',
    "req_fields": ["SiteID", "MO", "operationalState", "riPortRef1", "riPortRef2", "STATUS"]
    },
    {
    "Header": "EXTERNAL ALARM SETTING",		
    "Start Point" : "print $Siteid:EXTERNAL ALARM SETTING START",	
    "End Point" : "print $Siteid:EXTERNAL ALARM SETTING END",
    "level": 'level1'
    },
    {
    "Header": "S1(MME) Status",		
    "Start Point" : "print $Siteid:MME STATUS START",	
    "End Point" : "print $Siteid:MME STATUS END",
    "level": 'level1'
    },
    {
    "Header": "X2 LINK STATUS START",		
    "Start Point" : "print $Siteid:X2 LINK STATUS START",	
    "End Point" : "print $Siteid:X2 LINK STATUS END",
    "level": 'level1'
    },
]

export default cmds;