function scopeOfSupply(rows){
    return(
        `
        <h4>1.0 SCOPE OF SUPPLY</h4>

        <ol style=" margin-left:5px;">

        <li style="margin-bottom:10px;">
            CCOE/PESO Certified Electric Heater Bundle with elements, Baffle plates & supports suitable for Horizontal insertion in hazardous area.
        </li>
        <li style="margin-bottom:10px;">
            CCOE/PESO Flameproof Terminal box assembly for the Electric Heater bundle
            suitable for Hazardous area, Zone-1, Gas group IIB, temp Class T1 and IP 65
            in accordance with IEC 60079 Standard.
        </li>

  <li style="margin-bottom:10px;">
    Element skin temperature sensors &amp; Tube sheet Temperature Sensors with
    CCOE/PESO Certified SS316 Ex'd' head suitable for hazardous area, Zone-1,
    Gas group IIB, temp Class T1 and IP 65 in accordance with IEC 60079 Standard.
  </li>

  <li style="margin-bottom:10px;">
    Element skin temperature sensors (RTD-PT-100 Duplex).
  </li>

  <li style="margin-bottom:10px;">
    Mechanical design of Electric Heater system.
  </li>

  <li style="margin-bottom:10px;">
    Surface Preparation and painting as per project specification.
  </li>

  <li style="margin-bottom:10px;">
    Inspection &amp; Testing as per project specification.
  </li>

  <li style="margin-bottom:10px;">
    Packing in accordance with project requirement.
  </li>

  <li style="margin-bottom:10px; font-weight:bold;">
    Delivery EX Work – UDAIPUR.
  </li>
</ol>

<div>Note: any other additional scope shall be discussed and agreed mutually prior to order finalization.</div>
<br/>
<div style="margin:10px; font-weight:bold;">Our offer for your Project consist of below materials (Table 1)
</div>

<table width="100%" cellpadding="0" cellspacing="0" border="1"
       style="margin-y:10px; border-collapse:collapse; font-size:12px;border-collapse: collapse; ">
  <tr>
    <th>Sl. No</th>
    <th>Description</th>
    <th>Tag No</th>
    <th>Rating / Voltage</th>
    <th>Quantity</th>
  </tr>

  ${rows
    .map(
      (row) => `
  <tr>
    <td align="center">${row.slNo}</td>
    <td>${row.description}</td>
    <td align="center">${row.tagNo}</td>
    <td align="center">${row.rating}</td>
    <td align="center">${row.quantity}</td>
  </tr>
  `
    )
    .join("")}
</table>
        `
    )
}
export default scopeOfSupply;