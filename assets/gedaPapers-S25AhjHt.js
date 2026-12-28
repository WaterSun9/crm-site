import{F as e,I as t}from"./constants-Ci7UCuFr.js";var n=[{key:`project_year`,label:`Project year`,value:`2026-27`},{key:`tender_ref`,label:`GEDA tender ref no.`,value:`GEDA/Solar/2026-27/06 dt.02-06-2026 (n procure Tender Id- 310513)`},{key:`work_order`,label:`GEDA work order no. and date`,value:`GEDA/GB-Solar/2026-27/10/OW/7025 dt. 30-10-2026`,hint:`Ends with the date (dd-mm-yyyy).`},{key:`agency`,label:`Installer agency`,value:`Watersun Electrical Solutions Pvt Ltd`},{key:`agency_address`,label:`Agency address`,value:`Plot No. 40, Kandla Highway, GIDC, Radhanpur, Gujarat - 385340`},{key:`signer_name`,label:`Signed by (name)`,value:`Sandipkumar Jayantilal Trivedi`},{key:`signer_designation`,label:`Signatory designation`,value:`Director`},{key:`module_type`,label:`Type of PV modules`,value:`Mono PERC Bifacial`},{key:`inverter_count`,label:`Total no. of inverters`,value:`1`},{key:`agreement_place`,label:`GEB agreement made at (place)`,value:`Radhanpur`},{key:`grid_voltage`,label:`Grid voltage (GEB agreement)`,value:`230`},{key:`module_voltage`,label:`Module voltage`,value:`47.25`},{key:`inverter_voltage`,label:`Inverter voltage`,value:`230 V Ac 550 V Dc`},{key:`earth_tester_no`,label:`Earth tester serial no.`,value:`0518705`},{key:`megger_no`,label:`Megger serial no. and voltage`,value:`Waco-422627`}],r=`qorex_`,i={agency:`Solar Ace Energy Private Limited`,agency_address:`B-602, K P Epitome, Nr. Siddhivinayak Tower, Makarba, Ahmedabad, Gujarat - 380051`,signer_name:`Parth Patel`,signer_designation:`Project Engineer`,work_order:`GEDA/GB-Solar/2026-27/10/OW/7015 dt. 30-10-2026`},a=[`agency`,`agency_address`,`signer_name`,`signer_designation`],o={key:`letterhead`,label:`Watersun letterhead and logo`,value:`Yes`,choices:[[`Yes`,`Yes`],[`No`,`No`]]},s=[...n.map(e=>({...e,key:`${r}${e.key}`,value:i[e.key]||``,shared:a.includes(e.key)?``:e.key})),{...o,key:`${r}letterhead`,value:`No`}],c=t.map((e,t)=>[e.docType,`${t+1}. ${e.name}`]),l=[{key:`photo_p1`,label:`Left, top`,value:`install_plant_photo`,choices:c},{key:`photo_p2`,label:`Left, middle`,value:`install_inverter_acdb_dcdb`,choices:c},{key:`photo_p3`,label:`Left, bottom`,value:`install_la`,choices:c},{key:`photo_p4`,label:`Right, large`,value:`install_inverter_serial`,choices:c}],u=[...n,o,...s,...l],d=Object.fromEntries(u.filter(e=>e.choices).map(e=>[e.key,e.choices.map(([e])=>e)])),f=Object.fromEntries(u.map(e=>[e.key,e.value])),p={...f},ee=`map.`,m={},te=(e=[])=>{let t={...f},n={};return(e||[]).forEach(e=>{let r=String(e?.value??``).trim();!e||!r||d[e.key]&&!d[e.key].includes(r)||(e.key in f?t[e.key]=r:String(e.key).startsWith(`map.`)&&r!=="default"&&(n[e.key.slice(4)]=r))}),p=t,m=n,p},h=e=>m[e]||``,g=e=>p[e]??f[e]??``,_=e=>String(e?.channel_partner??``).trim().toLowerCase().includes(`qorex`),v=(e,t)=>_(t)?g(`qorex_${e}`)||(a.includes(e)?``:g(e)):g(e),y=`text:`,b=e=>f[e]??``,ne=`geda_papers`;b(`project_year`),b(`tender_ref`),b(`agency`),b(`work_order`),b(`agency_address`),b(`module_type`),b(`inverter_count`),b(`agreement_place`),b(`grid_voltage`);var x=(e=g(`work_order`))=>{let t=/(\d{2})-(\d{2})-(\d{4})\s*$/.exec(String(e||``).trim());return t?`${t[3]}-${t[2]}-${t[1]}`:``},S=()=>[`p1`,`p2`,`p3`,`p4`].map(t=>{let n=g(`photo_${t}`);return{docType:n,name:e[n]||``,place:t}}),C=e=>e==null?``:String(e).trim(),w=e=>(Array.isArray(e.panel_serial_no)?e.panel_serial_no:String(e.panel_serial_no||``).split(/[\n,;]+/)).map(C).filter(Boolean),T=e=>e&&e.lat!==null&&e.lat!==void 0&&e.lng!==null&&e.lng!==void 0&&Number.isFinite(Number(e.lat))&&Number.isFinite(Number(e.lng))?`${Number(e.lat).toFixed(6)}, ${Number(e.lng).toFixed(6)}`:``,E=[{key:`building`,label:`Name of government building`,card:e=>C(e.customer_name)},{key:`address1`,label:`Address 1`,card:e=>C(e.full_address)},{key:`address2`,label:`Address 2`},{key:`village`,label:`Village`,card:e=>C(e.villages)},{key:`taluka`,label:`Taluka`,card:e=>C(e.sub_divisions)},{key:`district`,label:`District`,card:e=>C(e.district)},{key:`phone`,label:`Beneficiary phone`,card:e=>C(e.phone_number)},{key:`email`,label:`Beneficiary email`,card:e=>C(e.email_address)},{key:`lat_lng`,label:`Latitude and longitude`,card:(e,t)=>T(t)},{key:`consumer_no`,label:`Consumer no.`,card:e=>C(e.consumer_no)},{key:`geda_reg_no`,label:`GEDA registration no.`,card:e=>C(e.registration_no)||C(e.feasibility_no)},{key:`geda_reg_date`,label:`GEDA registration date`,type:`date`,card:e=>C(e.registration_date)},{key:`work_order`,label:`GEDA work order no. and date`,card:e=>v(`work_order`,e)},{key:`agency`,label:`Installer agency`,card:e=>v(`agency`,e)},{key:`capacity_kw`,label:`Solar PV capacity (kW)`,card:e=>C(e.system_capacity_kwp)},{key:`install_date`,label:`Date of system installation`,type:`date`,card:e=>C(e.installation_date)},{key:`module_type`,label:`Type of PV modules`,card:e=>v(`module_type`,e)},{key:`module_make`,label:`Make of PV modules`,card:e=>C(e.module_brand)},{key:`module_wp`,label:`Capacity of each module (Wp)`,card:e=>C(e.module_wp)},{key:`module_count`,label:`Total no. of modules`,card:e=>C(e.no_of_modules)},{key:`inverter_make`,label:`Type and make of inverter`,card:e=>C(e.inverter_make)},{key:`inverter_kw`,label:`Capacity of each inverter (kW)`,card:e=>C(e.system_capacity_kwp)},{key:`inverter_count`,label:`Total no. of inverters`,card:e=>v(`inverter_count`,e)},{key:`ac_kw`,label:`Total capacity (AC)`,card:e=>C(e.system_capacity_kwp)},{key:`solar_meter_make`,label:`Solar meter make`},{key:`solar_meter_no`,label:`Solar meter serial no.`},{key:`bi_meter_make`,label:`Bi-directional meter make`},{key:`bi_meter_no`,label:`Bi-directional meter serial no.`},{key:`meter_date`,label:`Date of meter installation`,type:`date`},{key:`remarks`,label:`Remarks`},{key:`signer_name`,label:`Signed by (name)`,card:e=>v(`signer_name`,e)},{key:`signer_designation`,label:`Designation`,card:e=>v(`signer_designation`,e)},{key:`letter_date`,label:`Date of the undertaking`,type:`date`,card:e=>C(e.material_delivery_date)},{key:`module_voltage`,label:`Module voltage`,card:e=>v(`module_voltage`,e)},{key:`inverter_voltage`,label:`Inverter voltage`,card:e=>v(`inverter_voltage`,e)},{key:`inverter_serial`,label:`Inverter serial no.`,card:e=>C(e.inverter_serial_no)},{key:`panel_serials`,label:`Panel serial nos. (comma between)`,card:e=>w(e).join(`, `)},{key:`earth_tester_no`,label:`Earth tester serial no.`,card:e=>v(`earth_tester_no`,e)},{key:`megger_no`,label:`Megger serial no. and voltage`,card:e=>v(`megger_no`,e)},{key:`earth_pits`,label:`Earth pit values, pits 1 to 4 (comma between)`},{key:`insulation`,label:`Insulation resistance`},{key:`phase_phase`,label:`Phase to phase`},{key:`phase_earth`,label:`Phase to earth`},{key:`agreement_place`,label:`Agreement made at (place)`,card:e=>v(`agreement_place`,e)},{key:`agreement_date`,label:`Agreement date`,type:`date`,card:e=>x(v(`work_order`,e))},{key:`grid_voltage`,label:`Connected with the grid at (voltage level)`,card:e=>v(`grid_voltage`,e)},{key:`sanctioned_load`,label:`Sanctioned load / contract demand (kW)`,card:e=>C(e.system_capacity_kwp)},{key:`owner_name`,label:`Site owner name`,card:e=>C(e.customer_name)},{key:`owner_designation`,label:`Site owner designation`},{key:`report_date`,label:`Report date`,type:`date`},{key:`commission_date`,label:`Date of commissioning`,type:`date`,card:e=>C(e.installation_date)},{key:`service_from`,label:`Servicing period from`,type:`date`},{key:`service_to`,label:`Servicing period to`,type:`date`},{key:`check_cleaning`,label:`Status: cleaning of dust from SPV panels`},{key:`check_wiring`,label:`Status: interconnection of modules, PCU etc.`},{key:`check_fuse`,label:`Status: fuse in distribution boxes, switches`},{key:`difficulties`,label:`Difficulties / problem faced by user`},{key:`repair_action`,label:`Diagnosis details / repair action`},{key:`working`,label:`Is the system working satisfactorily?`,options:[`YES`,`NO`]},{key:`not_working_reason`,label:`If NO, reason and suggested remedies`},{key:`last_reading_date`,label:`Last quarter reading date`,type:`date`},{key:`reading_date`,label:`Present quarter reading date`,type:`date`},{key:`solar_last`,label:`Solar meter, last quarter (kWh)`},{key:`solar_now`,label:`Solar meter, present quarter (kWh)`},{key:`inverter_last`,label:`Inverter generation, last quarter (kWh)`},{key:`inverter_now`,label:`Inverter generation, present quarter (kWh)`},{key:`bi_import`,label:`Bi-directional meter, import (kWh)`},{key:`bi_export`,label:`Bi-directional meter, export (kWh)`},{key:`ac_watt`,label:`Instantaneous AC power at inverter (Watt)`},{key:`irradiance`,label:`Instantaneous irradiance (Watt/m2)`},{key:`module_area`,label:`Area of one module (m2)`},{key:`module_efficiency`,label:`Module efficiency (%)`},{key:`pr_reason`,label:`Technical reason, if performance ratio is under 70%`}],D=Object.fromEntries(E.map(e=>[e.key,e])),O=e=>({get:t=>C(t[e])}),k=[{id:`card:customer_name`,group:`Customer card`,label:`Customer name`,...O(`customer_name`)},{id:`card:full_address`,group:`Customer card`,label:`Full address`,...O(`full_address`)},{id:`card:villages`,group:`Customer card`,label:`Village`,...O(`villages`)},{id:`card:sub_divisions`,group:`Customer card`,label:`Tehsil / Sub Division`,...O(`sub_divisions`)},{id:`card:district`,group:`Customer card`,label:`District`,...O(`district`)},{id:`card:pincode`,group:`Customer card`,label:`Pincode`,...O(`pincode`)},{id:`card:phone_number`,group:`Customer card`,label:`Phone`,...O(`phone_number`)},{id:`card:email_address`,group:`Customer card`,label:`Email`,...O(`email_address`)},{id:`card:consumer_no`,group:`Customer card`,label:`Consumer no.`,...O(`consumer_no`)},{id:`card:folder_no`,group:`Customer card`,label:`File no.`,...O(`folder_no`)},{id:`calc:geda_reg_no`,group:`Customer card`,label:`Registration no. (else Feasibility no.)`,get:e=>C(e.registration_no)||C(e.feasibility_no)},{id:`card:feasibility_no`,group:`Customer card`,label:`Feasibility no.`,...O(`feasibility_no`)},{id:`card:system_capacity_kwp`,group:`Customer card`,label:`Capacity (kWp)`,...O(`system_capacity_kwp`)},{id:`card:module_brand`,group:`Customer card`,label:`Panel make`,...O(`module_brand`)},{id:`card:module_wp`,group:`Customer card`,label:`Panel Wp`,...O(`module_wp`)},{id:`card:no_of_modules`,group:`Customer card`,label:`No. of panels`,...O(`no_of_modules`)},{id:`calc:panel_serials`,group:`Customer card`,label:`Panel serial nos.`,get:e=>w(e).join(`, `)},{id:`card:inverter_make`,group:`Customer card`,label:`Inverter make`,...O(`inverter_make`)},{id:`card:inverter_serial_no`,group:`Customer card`,label:`Inverter serial no.`,...O(`inverter_serial_no`)},{id:`calc:site`,group:`Customer card`,label:`Site location (latitude, longitude)`,get:(e,t)=>T(t)},{id:`card:registration_date`,group:`Dates`,label:`Registration date`,type:`date`,...O(`registration_date`)},{id:`card:material_delivery_date`,group:`Dates`,label:`Material delivery date`,type:`date`,...O(`material_delivery_date`)},{id:`card:installation_date`,group:`Dates`,label:`Installation date`,type:`date`,...O(`installation_date`)},{id:`stage:discom_agreement_date`,group:`Dates`,label:`Agreement execution date (DISCOM Submission)`,type:`date`,get:e=>C(e.stages_remarks?.discom_agreement_date)},{id:`calc:work_order_date`,group:`Dates`,label:`Work order date (Document values)`,type:`date`,get:e=>x(v(`work_order`,e))},...n.map(e=>({id:`fixed:${e.key}`,group:`Document values`,label:e.label,get:t=>v(e.key,t)})),{id:`fill`,group:`Other`,label:`Typed under Fill`,get:()=>``}],A=Object.fromEntries(k.map(e=>[e.id,e])),re=[{id:`date`,label:`Dates`},{id:`place`,label:`Place and address`},{id:`customer`,label:`Customer and registration`},{id:`system`,label:`System`},{id:`agency`,label:`Agency and signer`},{id:`typed`,label:`Typed under Fill`}],ie={geda_reg_date:`date`,install_date:`date`,meter_date:`date`,letter_date:`date`,agreement_date:`date`,report_date:`date`,commission_date:`date`,service_from:`date`,service_to:`date`,last_reading_date:`date`,reading_date:`date`,address1:`place`,address2:`place`,village:`place`,taluka:`place`,district:`place`,agreement_place:`place`,building:`customer`,owner_name:`customer`,phone:`customer`,email:`customer`,consumer_no:`customer`,geda_reg_no:`customer`,capacity_kw:`system`,module_type:`system`,module_make:`system`,module_wp:`system`,module_count:`system`,inverter_make:`system`,inverter_kw:`system`,inverter_count:`system`,ac_kw:`system`,sanctioned_load:`system`,inverter_serial:`system`,panel_serials:`system`,lat_lng:`system`,grid_voltage:`system`,module_voltage:`system`,inverter_voltage:`system`,earth_tester_no:`system`,megger_no:`system`,work_order:`agency`,agency:`agency`,signer_name:`agency`,signer_designation:`agency`},ae={"card:registration_date":`date`,"card:material_delivery_date":`date`,"card:installation_date":`date`,"stage:discom_agreement_date":`date`,"calc:work_order_date":`date`,"card:full_address":`place`,"card:villages":`place`,"card:sub_divisions":`place`,"card:district":`place`,"card:pincode":`place`,"fixed:agreement_place":`place`,"fixed:agency_address":`place`,"card:customer_name":`customer`,"card:phone_number":`customer`,"card:email_address":`customer`,"card:consumer_no":`customer`,"card:folder_no":`customer`,"calc:geda_reg_no":`customer`,"card:feasibility_no":`customer`,"card:system_capacity_kwp":`system`,"card:module_brand":`system`,"card:module_wp":`system`,"card:no_of_modules":`system`,"calc:panel_serials":`system`,"card:inverter_make":`system`,"card:inverter_serial_no":`system`,"calc:site":`system`,"fixed:module_type":`system`,"fixed:inverter_count":`system`,"fixed:grid_voltage":`system`,"fixed:module_voltage":`system`,"fixed:inverter_voltage":`system`,"fixed:earth_tester_no":`system`,"fixed:megger_no":`system`,"fixed:project_year":`agency`,"fixed:tender_ref":`agency`,"fixed:work_order":`agency`,"fixed:agency":`agency`,"fixed:signer_name":`agency`,"fixed:signer_designation":`agency`},j=e=>ie[e]||`typed`,oe=(e,t=``)=>{let n=j(e)===`typed`?`system`:j(e);return k.filter(e=>e.id===`fill`||ae[e.id]===n||e.id===t)},se={building:`card:customer_name`,owner_name:`card:customer_name`,address1:`card:full_address`,village:`card:villages`,taluka:`card:sub_divisions`,district:`card:district`,phone:`card:phone_number`,email:`card:email_address`,lat_lng:`calc:site`,consumer_no:`card:consumer_no`,geda_reg_no:`calc:geda_reg_no`,geda_reg_date:`card:registration_date`,work_order:`fixed:work_order`,agency:`fixed:agency`,capacity_kw:`card:system_capacity_kwp`,install_date:`card:installation_date`,module_type:`fixed:module_type`,module_make:`card:module_brand`,module_wp:`card:module_wp`,module_count:`card:no_of_modules`,inverter_make:`card:inverter_make`,inverter_kw:`card:system_capacity_kwp`,ac_kw:`card:system_capacity_kwp`,sanctioned_load:`card:system_capacity_kwp`,inverter_count:`fixed:inverter_count`,signer_name:`fixed:signer_name`,signer_designation:`fixed:signer_designation`,commission_date:`card:installation_date`,letter_date:`card:material_delivery_date`,inverter_serial:`card:inverter_serial_no`,panel_serials:`calc:panel_serials`,agreement_place:`fixed:agreement_place`,agreement_date:`calc:work_order_date`,grid_voltage:`fixed:grid_voltage`,module_voltage:`fixed:module_voltage`,inverter_voltage:`fixed:inverter_voltage`,earth_tester_no:`fixed:earth_tester_no`,megger_no:`fixed:megger_no`},M=e=>se[e]||`fill`,ce=`building.owner_name.consumer_no.geda_reg_no.lat_lng.inverter_serial.panel_serials.solar_meter_no.bi_meter_no.earth_pits.insulation.phase_phase.phase_earth.check_cleaning.check_wiring.check_fuse.difficulties.repair_action.working.not_working_reason.last_reading_date.reading_date.solar_last.solar_now.inverter_last.inverter_now.bi_import.bi_export.ac_watt.irradiance.pr_reason`.split(`.`),N=e=>!ce.includes(e),P=e=>h(e).startsWith(`text:`)&&N(e)?h(e).slice(y.length).trim():``,F=e=>A[h(e)]||P(e)?h(e):M(e),le=(e,t,n)=>{let r=P(e.key);if(r)return r;let i=A[h(e.key)];if(!i)return e.card?e.card(t||{},n):``;let a=i.get(t||{},n);return i.type===`date`&&e.type!==`date`?z(a):a},ue=e=>{let t=e?.geda_papers;if(!t)return{};if(typeof t==`string`)try{return JSON.parse(t)||{}}catch{return{}}return typeof t==`object`?t:{}},I=(e={},t=null)=>Object.fromEntries(E.map(n=>[n.key,le(n,e,t)])),L=(e={},t=null)=>{let n=I(e,t),r=ue(e);return{...Object.fromEntries(E.map(({key:e})=>[e,e in r?C(r[e]):n[e]])),fixed:Object.fromEntries([`project_year`,`tender_ref`,`agency`,`agency_address`].map(t=>[t,v(t,e)]))}},de=(e,t={},n=null)=>{let r=I(t,n),i={};return E.forEach(({key:t})=>{let n=C(e?.[t]);n!==r[t]&&(i[t]=n)}),i},R=e=>C(e)===``,z=e=>{let t=/^(\d{4})-(\d{2})-(\d{2})/.exec(C(e));return t?`${t[3]}-${t[2]}-${t[1]}`:C(e)},B=e=>C(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),V=(e,t)=>B(D[t]?.type===`date`?z(e[t]):e[t]),H=(...e)=>e.map(e=>B(e)).filter(Boolean).join(` &amp; `),U=(e,t=40)=>e||`<span class="line" style="min-width:${t}mm"></span>`,W=e=>`<table class="grid">${e.map(([e,t],n)=>`<tr><td class="no">${n+1}</td><td class="label">${e}</td><td class="value">${t||``}</td></tr>`).join(``)}</table>`,G=`<div class="sign two"><div>Name, Designation and Signature of the Solar Rooftop System Installer /Supplier Agency with seal</div><div>Name &amp; Signature of beneficiary with seal along with Designation</div></div>`,fe=`<div class="sign"><div>Name, Designation and Signature of the Solar Rooftop System Installer /Supplier Agency with seal</div></div>`,K=e=>e.map(C).filter((e,t,n)=>e&&n.findIndex(t=>t.toLowerCase()===e.toLowerCase())===t).join(`, `),q=e=>K([e.address1,e.address2,e.village,e.taluka,e.district]),J=e=>K([e.building,q(e)]),Y=(e,t)=>e?.fixed?.[t]??g(t),X=e=>{let t=C(e).replace(/,/g,``);return t!==``&&Number.isFinite(Number(t))?Number(t):null},Z=e=>String(Number(e.toFixed(2))),Q=(e,t)=>X(e)===null||X(t)===null?``:Z(X(t)-X(e)),pe=(e,t,n)=>Q(e,t)===``||!(X(n)>0)?``:Z((X(t)-X(e))/(2160*X(n))*100),me=e=>{let[t,...n]=[`ac_watt`,`irradiance`,`module_area`,`module_count`,`module_efficiency`].map(t=>X(e[t]));if(t===null||n.some(e=>!(e>0)))return``;let[r,i,a,o]=n;return Z(t/(r*i*a*(o/100))*100)},$=[{id:`completion`,title:`GEDA Completion Certificate`,docType:`geda_completion_certificate`,fields:[`building`,`address1`,`address2`,`village`,`taluka`,`district`,`geda_reg_no`,`geda_reg_date`,`consumer_no`,`agency`,`capacity_kw`,`solar_meter_make`,`solar_meter_no`,`bi_meter_make`,`bi_meter_no`,`meter_date`,`remarks`],pages:e=>[`
<h1>Completion Certificate of Grid Connected Solar Rooftop System-${B(Y(e,`project_year`))}</h1>
<p>This is to certify that following Grid Connected Solar Rooftop System has been Installed &amp; Commissioned. The details of the system are as under:</p>
${W([[`Name of Government Building`,V(e,`building`)],[`Address 1`,V(e,`address1`)],[`Address 2`,V(e,`address2`)],[`Village`,V(e,`village`)],[`Taluka`,V(e,`taluka`)],[`District`,V(e,`district`)],[`Project Year`,B(Y(e,`project_year`))],[`GEDA Registration No. &amp; Date`,H(e.geda_reg_no,z(e.geda_reg_date))],[`Consumer No.`,V(e,`consumer_no`)],[`Name of the Installer Agency`,V(e,`agency`)],[`Solar PV System Capacity (kW)`,V(e,`capacity_kw`)],[`Solar Meter make &amp; Number`,H(e.solar_meter_make,e.solar_meter_no)],[`Bi-directional Meter make &amp; Number`,H(e.bi_meter_make,e.bi_meter_no)],[`Date of Installation of Bidirectional meter`,V(e,`meter_date`)],[`Remarks if any:`,V(e,`remarks`)]])}
<p>It is to further certify that above work has been successfully completed and found satisfactory as per tender terms and conditions.</p>
${G}`]},{id:`details`,title:`GEDA Details of Solar Rooftop System`,docType:`geda_system_details`,fields:[`building`,`address1`,`address2`,`village`,`taluka`,`district`,`geda_reg_no`,`phone`,`email`,`consumer_no`,`lat_lng`,`module_type`,`module_make`,`module_wp`,`module_count`,`inverter_make`,`inverter_kw`,`inverter_count`,`ac_kw`,`solar_meter_make`,`solar_meter_no`,`bi_meter_make`,`bi_meter_no`,`meter_date`],pages:e=>[`
<h2>Gujarat Energy Development Agency, Gandhinagar</h2>
<h1>Details of Solar Rooftop System (${B(Y(e,`project_year`))})</h1>
${W([[`Name &amp; Address of the Applicant`,B(J(e))],[`GEDA Registration No.`,V(e,`geda_reg_no`)],[`Beneficiary Contact Number`,V(e,`phone`)],[`Beneficiary e-mail ID`,V(e,`email`)],[`Consumer no.`,V(e,`consumer_no`)],[`Latitude and Longitude`,V(e,`lat_lng`)],[`Type of Solar Photovoltaic Modules`,V(e,`module_type`)],[`Make of Solar Photovoltaic Modules`,V(e,`module_make`)],[`Capacity (Wp) of each Photovoltaic Modules`,V(e,`module_wp`)],[`Total Number of Photovoltaic Modules`,V(e,`module_count`)],[`Type &amp; make of Inverters`,V(e,`inverter_make`)],[`Capacity(kW) of each Inverters (Nominal Rated Output Capacity)`,V(e,`inverter_kw`)],[`Total Nos of Inverters`,V(e,`inverter_count`)],[`Total Capacity of Solar Power Project(AC)`,V(e,`ac_kw`)],[`Make of Solar Meter`,V(e,`solar_meter_make`)],[`Solar Meter Serial No.`,V(e,`solar_meter_no`)],[`Make of Bidirectional Meter`,V(e,`bi_meter_make`)],[`Bidirectional Meter Serial No.`,V(e,`bi_meter_no`)],[`Date of Installation of Meters`,V(e,`meter_date`)]])}
${fe}`]},{id:`installation`,title:`GEDA Installation Certificate`,docType:`geda_installation_certificate`,fields:[`work_order`,`geda_reg_no`,`geda_reg_date`,`consumer_no`,`capacity_kw`,`building`,`address1`,`address2`,`village`,`taluka`,`district`,`install_date`,`agency`],pages:e=>[`
<h1>Installation Certificate</h1>
<h2>Government Building ${B(Y(e,`project_year`))}</h2>
<table class="grid boxed">
<tr><td class="label">GEDA Work Order No. and Date</td><td>${V(e,`work_order`)}</td></tr>
<tr><td class="label">GEDA Tender Ref No:</td><td>${B(Y(e,`tender_ref`))}</td></tr>
<tr><td class="label">GEDA Registration No. &amp; Date:-</td><td>${H(e.geda_reg_no,z(e.geda_reg_date))}</td></tr>
<tr><td class="label">Consumer No.:-</td><td>${V(e,`consumer_no`)}</td></tr>
<tr><td class="label">Project Description:-</td><td>Supply &amp; Installation of ${U(V(e,`capacity_kw`),15)} kW Grid Connected Solar Rooftop System on Government Building ${B(Y(e,`project_year`))}.</td></tr>
<tr><td class="label">Name of Government Site (Beneficiary):-</td><td>${V(e,`building`)}</td></tr>
<tr><td class="label">Address of Project Site:-</td><td>${B(q(e))}</td></tr>
<tr><td class="label">Date of System Installation:-</td><td>${V(e,`install_date`)}</td></tr>
</table>
<p>We hereby confirm that, we ${U(V(e,`agency`),60)} have installed grid connected Solar PV project on aforementioned government building as above. The Work of installation has been successfully completed. The Photograph of the Installed Solar Rooftop System is enclosed herewith.</p>
${G}`]},{id:`structural`,title:`GEDA Structural Integrity Undertaking`,docType:`geda_structural_undertaking`,fields:[`letter_date`,`agency`,`signer_name`,`signer_designation`,`building`,`address1`,`address2`,`village`,`taluka`,`district`,`geda_reg_no`,`capacity_kw`],pages:(e,{stamp:t}={})=>{let n=B(J(e));return[`
<p class="right">Date: ${U(V(e,`letter_date`),30)}</p>
<p>To,<br>GUJARAT ENERGY DEVELOPMENT AGENCY<br>Gandhinagar</p>
<p class="subject">Subject: Structural stability, sustainability against wind pressure and safety related aspects of mounting structure deployed in solar rooftops.</p>
<p>Respected Sir/Madam,</p>
<p>${U(V(e,`agency`),60)} (the &ldquo;Company/Firm&rdquo;) is SUCCESSFUL BIDDER of GEDA for implementation of the solar roof tops programme in Government sector by the virtue of being technically qualified for solar roof top Tender floated by GEDA during year ${B(Y(e,`project_year`))} (the &ldquo;Tender&rdquo;). I, the undersigned ${U(V(e,`signer_name`),45)}, ${U(V(e,`signer_designation`),35)}, the Owner of Company/Firm have also agreed to abide by the terms and conditions and the technical specifications of the solar roof top PV system provided in the Tender document.</p>
<p>In accordance with the provision of the Tender, the minimum ground clearance of the bottom most edge of solar panel from roof level has been specified as 300 mm to 1200mm. Further that the structure design shall be such that it withstands the wind speed of 150 km/hr and that the thickness of the structure material shall not less than 2.0 mm in case of GI Rectangular / Square hollow Pipe section and other than above the material thickness should be minimum 2.5 mm as per tender terms and conditions.</p>
<p>I/we hereby declare that the module mounting structure and all its components including but not limited to fixing of the solar panels to the structure, welded joints, fasteners, zinc spray, grouting/fixing of the structure to the roof surface etc. installed by us at all the solar roof systems registered with GEDA under the Tender, have been designed to provide adequate stability to bear the load and to withstand the wind speed of 150 km/hr. Further I/we certify that I/we have ascertained and vetted the design of the structure ourselves and by a Structural Engineer to ensure stability and safeness of each of the installation to sustain the wind pressure throughout the lifespan of the installation.</p>
<p>In this regard, we have also obtained the certificate of the Structural Engineer for the installation at <b>${U(n,80)}, ${U(V(e,`geda_reg_no`),30)} Capacity ${U(V(e,`capacity_kw`),12)} kW</b> regarding the stability of the structure and its strength to sustain a wind speed of 150km/hr. The copy of the certificates of the Structural Engineer is attached herewith.</p>`,`
<p>I/we further undertake and assure you that the structural stability of the module mounting structure including all the components installed by us at above mentioned site is our responsibility throughout the life span of the solar rooftop PV system.</p>
<p>I/We also absolve GEDA of any such responsibility of the safety and the stability of the structure and the solar panels, whatsoever that may arise during the lifespan of the solar roof top PV system.</p>
<p>Thanking you,<br>Yours faithfully,</p>
<p class="gap">Signature<br>${t?`<img class="stamp" src="${B(t)}" alt=""><br>`:``}Name: ${V(e,`signer_name`)}<br>Designation: ${V(e,`signer_designation`)}<br>Stamp of the Solar Installer Agency/Company/Firm</p>
<p><i><b>Encl: Certificates of the Structural Engineer</b></i></p>`]}},{id:`selfcert`,title:`GEDA Self Certification`,docType:`geda_self_certificate`,fields:`building.address1.address2.village.taluka.district.consumer_no.geda_reg_no.geda_reg_date.module_make.module_wp.module_count.capacity_kw.module_voltage.inverter_make.inverter_kw.inverter_count.ac_kw.inverter_voltage.inverter_serial.panel_serials.earth_tester_no.megger_no.earth_pits.insulation.phase_phase.phase_earth.install_date.agency`.split(`.`),pages:e=>{let t=B(q(e)),n=String(e.earth_pits||``).split(/[,;\s]+/).map(C).filter(Boolean),r=e=>U(B(n[e]),12),i=String(e.panel_serials||``).split(/[\n,;]+/).map(C).filter(Boolean),a=`<div class="sign two plain-sign"><div>Signature of Electrical Supervisor-<br>Name of Electrical Supervisor</div><div>Signature of Licensed Electrical Contractor-<br>Electrical Contractor License No.-</div></div>`;return[`
<h1>Self-Certification for Solar Roof top Installations up to 10KW</h1>
<p class="indent">This is to certify that the installation of Solar roof top power plant along with its associated equipment of capacity <b>(${U(V(e,`module_count`),8)}) X (${U(V(e,`module_wp`),10)} Wp) = ${U(V(e,`capacity_kw`),10)} KWp AT ${U(t,50)}</b> has been carried out by us/me and the details of the Installation as well as the test results are as under:</p>
<p class="section">1. Details of Consumer :</p>
<table class="grid boxed consumer">
<tr><td class="label">Name: ${V(e,`building`)}</td><td>Address: ${t}</td></tr>
<tr><td class="label">Electricity Connection no. ${V(e,`consumer_no`)}</td><td></td></tr>
<tr><td class="label">registration no. ${V(e,`geda_reg_no`)}<br><span class="normal">Date: ${V(e,`geda_reg_date`)}</span></td><td></td></tr>
</table>
<p class="section">2. Details of Solar PV cells and Invertor</p>
<table class="grid boxed compact">
<tr><th class="no">No.</th><th>Particular</th><th>Modules</th><th>Inverter</th></tr>
<tr><td class="no">1.</td><td class="label">Make</td><td>${V(e,`module_make`)}</td><td>${V(e,`inverter_make`)}</td></tr>
<tr><td class="no">2.</td><td class="label">Capacity</td><td>${e.module_wp?`${V(e,`module_wp`)}Wp`:``}</td><td>${e.inverter_kw?`${V(e,`inverter_kw`)}KW`:``}</td></tr>
<tr><td class="no">3.</td><td class="label">No. of Modules/Invertor</td><td>${V(e,`module_count`)}</td><td>${V(e,`inverter_count`)}</td></tr>
<tr><td class="no">4.</td><td class="label">Total Capacity</td><td>${e.capacity_kw?`${V(e,`capacity_kw`)}KWp`:``}</td><td>${V(e,`ac_kw`)}${/^[\d.]+$/.test(e.ac_kw)?`KW`:``}</td></tr>
<tr><td class="no">5.</td><td class="label">Voltage</td><td>${V(e,`module_voltage`)}</td><td>${V(e,`inverter_voltage`)}</td></tr>
<tr><td class="no">6.</td><td class="label">Sr No</td><td>Attached Separate Sheet</td><td class="serial">${V(e,`inverter_serial`)}</td></tr>
</table>
<p class="section">3. Test Results :</p>
<table class="grid boxed compact tests">
<tr><th>Earthing</th><th>Insulation resistance</th></tr>
<tr><td>Earth Tester Sr no.- ${V(e,`earth_tester_no`)}</td><td>Meggar Sr no and voltage: ${V(e,`megger_no`)}</td></tr>
<tr><td>Earth Resistance values for all Earth Pits-<br>1. ${r(0)} &nbsp; 3. ${r(2)}<br>2. ${r(1)} &nbsp; 4. ${r(3)}</td>
<td>Insulation Resistance : ${V(e,`insulation`)}<br>Phase to Phase : ${V(e,`phase_phase`)}<br>Phase to Earth : ${V(e,`phase_earth`)}</td></tr>
</table>
<p>The work of aforesaid installation has been completed by us on <b>${U(V(e,`install_date`),25)}</b> and it is to hereby declare that</p>
<ol class="alpha">
<li>All PV modules and its supporting structures have enough mechanical strength and it conforms to the relevant codes/guidelines prescribed in this behalf.</li>
<li>All cables/wires, protective switchgears as well as Earthlings are of adequate ratings/size and they conforms to the requirements of Central Electricity Authority (Measures relating to safety and electrical supply), Regulations 2010 as well as the relevant codes/guidelines prescribed in this behalf.</li>
<li>The work of aforesaid Installation has been carried out in conformance with the requirements of Central Electricity Authority (Measures relating to safety and electrical supply), Regulations 2010 and the relevant codes/guidelines prescribed in this behalf. The installation is tested by us and is found safe to be energized.</li>
</ol>
${a}`,`
<h2>${V(e,`agency`)}</h2>
<table class="grid boxed compact">
<tr><td class="label">Customer Name:</td><td>${V(e,`building`)}</td></tr>
<tr><td class="label">Address:</td><td>${t}</td></tr>
<tr><td class="label">System Capacity:</td><td>${e.capacity_kw?`${V(e,`capacity_kw`)} kWp`:``}</td></tr>
<tr><td class="label">Inverter Make</td><td>${V(e,`inverter_make`)}</td></tr>
<tr><td class="label">Inverter Sr. No.</td><td class="serial">${V(e,`inverter_serial`)}</td></tr>
</table>
<table class="grid boxed compact serials">
<tr><th class="no">Sr. No.</th><th>Panel Serial No.</th></tr>
${(i.length?i:[``,``,``,``]).map((e,t)=>`<tr><td class="no">${t+1}</td><td class="serial">${B(e)}</td></tr>`).join(``)}
</table>
${a}`]}},{id:`agreement`,title:`GEB Inter Connection Agreement`,docType:`geb_interconnection_agreement`,noHeader:!0,fields:[`agreement_place`,`agreement_date`,`building`,`consumer_no`,`address1`,`address2`,`village`,`taluka`,`district`,`geda_reg_no`,`geda_reg_date`,`capacity_kw`,`grid_voltage`],pages:e=>{let t=/^(\d{4})-(\d{2})-(\d{2})/.exec(C(e.agreement_date)),n=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],r=t?String(Number(t[3])):``,i=t&&n[Number(t[2])-1]||``,a=t?t[1]:``,o=V(e,`building`),s=B(q(e)),c=V(e,`capacity_kw`);return[`
<p class="center"><b><u>(On Stamp Paper of Rs.300/-)</u></b></p>
<p class="center"><b><u>Inter connection Agreement (Provisional) between Distribution Licensees and solar PV project owner</u></b></p>
<h2>Inter Connection agreement for Captive use<br>[for other than Residential consumer]</h2>
<p>This provisional Agreement is made and entered into at (location) ${U(V(e,`agreement_place`),30)} on this (date) ${U(B(r),10)} day of (month) ${U(B(i),22)} (year) ${U(B(a),14)} between the</p>
<p>Consumer, by the name of ${U(o,100)}<br>Consumer, Number ${U(V(e,`consumer_no`),40)} having premises ${U(s,60)} hereinafter referred to as &ldquo;Consumer&rdquo; which expression shall include its permitted assigns and successors) as first part.</p>
<p class="center"><b>AND</b></p>
<p><b><u>Uttar Gujarat Vij Company Limited</u></b>, a Company registered under the Companies Act 1956/2013 and functioning as the &rdquo;Distribution Company&rdquo; or &ldquo;DISCOM&rdquo; under the Electricity Act 2003 having its Head Office at, <b><u>UGVCL Regd. &amp; Corporate Office, Visnagar Road, Mehsana -384001</u></b> (hereinafter referred to as &ldquo;UGVCL&rdquo; or &ldquo;Distribution Licensee&rdquo; or &ldquo;DISCOM&rdquo; which expression shall include its permitted assigns and successors) a Party of the Second Part.</p>
<p class="center"><b>AND WHEREAS</b></p>
<p>The solar project of ${U(o,90)} has been registered by the Gujarat Energy Development Agency (i.e. GEDA) vide letter No. <b>${U(V(e,`geda_reg_no`),40)}</b> Date: <b>${U(V(e,`geda_reg_date`),25)}</b> to set up Photovoltaic (PV) based Solar Power Generating Plant (SPG) of <b>${U(c?`${c} kW`:``,18)}</b> (DC) capacity at his/her/its premises in legal possession including any rooftop or terrace at ${U(s,90)} Connected with <b>UGVCL</b>&rsquo;s grid at ${U(V(e,`grid_voltage`),25)} Voltage level for his/her/its own use within the same premises and commissioned during the operative period of under Gujarat Solar Power Policy &ndash; 2021 under the option*:</p>
<p class="options">Option 1: MSME (Manufacturing) Enterprise.<br>Or<br>Option 2: Other than MSME (Manufacturing) Enterprise.<br>Or<br>Option 3: Solar Project set up for RPO Compliance [applicable only for Obligated Entity]</p>
<p class="small">[Note: The eligible MSME (Manufacturing) Enterprise desiring to avail benefits of the Policy, may opt for the Option1 upon submission of documentary proof]<br>* [Not applicable Options are to be strike out]</p>
<p>Consumer No. ${U(V(e,`consumer_no`),40)}</p>`,`
<p class="center"><b>AND WHEREAS</b></p>
<p>Government of Gujarat has declared Gujarat Solar Power Policy 2021 on 29.12.2020 operative for the control period from date of its notification (29.12.2020) to 31st December 2025. The Solar Power Systems installed and commissioned during the operative period shall become eligible for the benefits and incentives declared under the Policy, for the period of 25 years from the date of commissioning or for the life span of the Solar Power System, whichever is earlier.</p>
<p>The incorporation of provisions of Solar Power Policy &ndash; 2021 in the Gujarat Electricity Regulatory Commission (Net Metering Rooftop Solar PV Grid Interactive Systems) Regulations, 2016, is the subject matter of pending petition filed by GUVNL before GERC.</p>
<p class="center"><b>AND WHEREAS</b></p>
<p>In order to facilitate commissioning of the solar projects pursuant to notification of New Solar Power Policy - 2021 effective from 29.12.2020, UGVCL has agreed to sign this agreement with Consumer in terms of provisions of Solar Power Policy-2021 on provisional basis as an interim arrangement subject to change as per further directive / decision of GERC.</p>
<p class="center"><b>AND WHEREAS</b></p>
<p>The Distribution Licensee agrees to provide grid connectivity to the Consumer and injection of the electricity generated from his Solar PV System of capacity <b>${U(c?`${c}KW`:``,15)}</b> (DC) into the power system of Distribution Licensee as per conditions of this agreement and in compliance with the applicable Policy / rules/ Regulations/ Codes (as amended from time to time) by the Consumer which includes-</p>
<ul>
<li>Government of Gujarat Solar Power Policy 2021</li>
<li>Central Electricity Authority (Measures relating to Safety and Electric Supply) Regulations, 2010.</li>
<li>Central Electricity Authority (Technical Standards for Connectivity to the Grid) Regulations, 2007 as amended from time to time</li>
<li>Central Electricity Authority (Installation and Operation of Meters) Regulation 2006.</li>
<li>Gujarat Electricity Regulatory Commission (Electricity Supply Code &amp; Related Matters) Regulations, 2015,</li>
<li>Gujarat Electricity Regulatory Commission Distribution Code, 2004 and amendments thereto,</li>
<li>Instruction, Directions and Circulars issued by Chief Electrical Inspector from time to time.</li>
<li>CEA (Technical Standards for connectivity of the Distributed Generation) Regulations, 2013 as amended from time to time.</li>
<li>Gujarat Electricity Regulatory Commission (Net Metering Rooftop Solar PV Grid Interactive Systems) Regulations, 2016 as amended from time to time.</li>
</ul>
<p>Both the parties hereby agree as follows:</p>
<ol class="clauses">
<li><b>Eligibility</b>
<ol>
<li>Consumer shall own the Solar PV System set up on its own premises or premises in his legal possession.</li>
<li>Consumer needs to consume electricity in the same premises where Solar PV System is set up.</li>
<li>Consumer has to meet the standards and conditions as specified in Gujarat Electricity Regulatory Commission Regulations and Central Electricity Authority Regulations and provisions of Government of Gujarat&rsquo;s Solar Power Policy 2021 for being integrated into grid/distribution system.</li>
</ol></li>
</ol>`,`
<ol class="clauses" start="2">
<li><b>Technical and Interconnection Requirements</b>
<ol>
<li>Consumer agrees that his Solar PV System and Metering System will conform to the standards and requirements specified in the Policy, Regulations and Supply Code as amended from time to time.</li>
<li>Consumer agrees that metering system(s) shall be installed at Solar PV System for recording the solar generation.</li>
<li>Consumer agrees that he has installed or will install, prior to connection of Solar Photovoltaic System to Distribution Licensee&rsquo;s distribution system, an isolation device (both automatic and inbuilt within inverter and external manual relays) and agrees for the Distribution Licensee to have access to and operation of this, if required and for repair &amp; maintenance of the distribution system.</li>
<li>Consumer agrees that in case of a power outage on Discom&rsquo;s system, Solar photovoltaic system will disconnect/isolate automatically and his plant will not inject power into Licensee&rsquo;s distribution system.</li>
<li>All the equipments connected to the distribution system shall be compliant with relevant International (IEEE/IEC) or Indian Standards (BIS) and installations of electrical equipments must comply with Central Electricity Authority (Measures of Safety and Electricity Supply) Regulations, 2010 as amended from time to time.</li>
<li>Consumer agrees that licensee will specify the interface/inter connection point and metering point.</li>
<li>Consumer and licensee agree to comply with the relevant CEA Regulations in respect of operation and maintenance of the plant, drawing and diagrams, site responsibility schedule, harmonics, synchronization, voltage, frequency, flicker etc.</li>
<li>In order to fulfill Distribution Licensee&rsquo;s obligation to maintain a safe and reliable distribution system, Consumer agrees that if it is determined by the Distribution Licensee that Consumer&rsquo;s Solar Photovoltaic System either causes damage to and/or produces adverse effects affecting other consumers or Distribution Licensee&rsquo;s assets, Consumer will have to disconnect Solar Photovoltaic System immediately from the distribution system upon direction from the Distribution Licensee and correct the problem to the satisfaction of distribution licensee at his own expense prior to reconnection.</li>
<li>The consumer shall be solely responsible for any accident to human being/animals whatsoever (fatal/non-fatal/departmental/non-departmental) that may occur due to back feeding from the Solar Photovoltaic System when the grid supply is off if so decided by CEI. The distribution licensee reserves the right to disconnect the consumer&rsquo;s installation at any time in the event of such exigencies to prevent accident or damage to man and material.</li>
</ol></li>
<li><b>Clearances and Approvals</b>
<ol>
<li>The Consumer shall obtain all the necessary statutory approvals and clearances (environmental and grid connection related) before connecting the photovoltaic system to the distribution system.</li>
</ol></li>
<li><b>Access and Disconnection</b>
<ol>
<li>Distribution Licensee shall have access to metering equipment and disconnecting means of the Solar Photovoltaic System, both automatic and manual, at all times.</li>
<li>In emergency or outage situation, where there is no access to the disconnecting means, both automatic and manual, such as a switch or breaker, Distribution Licensee may disconnect service to the premises of the Consumer.</li>
</ol></li>
</ol>`,`
<ol class="clauses" start="5">
<li><b>Liabilities</b>
<ol>
<li>Consumer shall indemnify Distribution Licensee for damages or adverse effects from his negligence or intentional misconduct in the connection and operation of Solar Photovoltaic System.</li>
<li>Distribution Licensee shall not be liable for delivery or realization by the Consumer of any fiscal or other incentive provided by the Central/State Government.</li>
<li>Distribution Licensee may consider the quantum of electricity generation from the Solar PV System owned and operated by (i) MSME (Manufacturing) Enterprise, (ii) Other than MSME (Manufacturing) Enterprise, (iii) surplus energy purchased by Distribution Licensees from the Solar project set up for RPO compliance (not under REC Mechanism), towards RPO compliance.</li>
</ol></li>
<li><b>Metering:</b>
<p>Company shall install the meter and metering equipment&rsquo;s as per specification given by GETCO / UGVCL for Generation meter and consumer meter. Metering arrangement shall be as per Central Electricity Authority (Installation and Operation of Meters) Regulations, 2006 as amended from time to time.</p></li>
<li><b>Commercial Settlement</b>
<p>The commercial settlement will be as follows:</p>
<ol>
<li>In case of HV/EHV consumers: The solar energy set-off shall be allowed between 07.00 hours to 18.00 hours of the same day basis. That means, the injected solar energy in the grid shall be set off against consumption of HT or EHV consumer during 07.00 hours to 18.00 hours on the same day basis.
<p>In case of net import of energy by the consumer from grid during 07.00 hours to 18.00 hours of same day, it shall be billed as per applicable tariff to respective category of consumers as approved by the Commission from time to time. The energy generated by Solar PV System shall be set off against units consumed (not against load/demand) and consumer shall pay demand charges, other charges, penalty etc. as applicable to other consumers of respective category.</p>
<p>In case of net export of solar energy by consumer in the grid during 07.00 hours to 18.00 hours on the same day basis, it shall be considered as surplus injection by consumer and same shall be compensated by DISCOM as per the rate mentioned in this agreement.</p></li>
<li>LT demand-based consumers: The set-off of solar energy shall be allowed between 07.00 hours to 18.00 hours of the same billing cycle basis. That means, the injected solar energy in the grid during a billing cycle shall be set off against consumption of consumer during 07.00 hours to 18.00 hours of the same billing cycle.
<p>After giving set off of solar energy in terms of above, in case of net import of energy by the consumer from grid during 07.00 hours to 18.00 hours of billing cycle, it shall be billed as per applicable tariff to respective category of consumers as approved by the Commission from time to time. The energy generated by Solar PV System shall be set off against units consumed (not against load/demand) and consumer shall pay demand charges, other charges, penalty etc. as applicable to other consumers of respective category.</p>
<p>In case of net export of solar energy by consumer in the grid during 07.00 hours to 18.00 hours of billing cycle, it shall be considered as surplus injection by consumer and same shall be compensated by DISCOM as per the rate mentioned in this agreement.</p></li>
</ol></li>
</ol>`,`
<ol class="clauses" start="7"><li class="continued"><ol start="3">
<li>LT Other than demand-based consumers: The energy set-off shall be allowed on billing cycle basis. That means, the generated solar energy during a billing cycle shall be consumed by the consumer during the same billing cycle. In case of net import of energy by the consumer from grid, the energy consumed from Distribution Licensee during the same billing cycle shall be billed as per applicable tariff to respective category of consumers as approved by the Commission from time to time. The energy generated by Solar PV System shall be set off against units consumed (not against load/demand) and consumer shall pay demand charges, other charges, penalty etc. as applicable to the respective category of consumers.
<p>In case of net export of solar energy by consumer in the grid during the billing cycle, it shall be considered as surplus injection by consumer and same shall be compensated by DISCOM as per the rate mentioned in this agreement.</p></li>
<li>Solar Project set up for RPO Compliance (Option 3): The energy set-off shall be allowed on 15 minutes time block basis. That means, the injected solar energy in the grid during a 15 minute time block shall be set off against the consumption of the consumer during the same 15 minute time block.
<p>In case of net import of energy by the consumer from grid on 15 minute time block basis, shall be billed as per applicable tariff to respective category of consumers as approved by the Commission from time to time. The energy generated by Solar PV System shall be set off against units consumed (not against load/demand) and consumer shall pay demand charges, other charges, penalty etc. as applicable to the respective category of consumers.</p>
<p>In case of net export of solar energy by consumer in the grid on 15 minute time block basis, it shall be considered as surplus injection by consumer and same shall be compensated by DISCOM as per the rate mentioned in this agreement.</p></li>
<li>The rate for Surplus Injection Compensation (SIC): Any surplus energy not consumed as per energy accounting shall be compensated by DISCOM at following rate towards Surplus Injection Compensation:
<ol type="i">
<li>In case of MSME Manufacturing Enterprises - At Rs. 2.25 / unit for first 5 years from commissioning of project and thereafter for the remaining term of the project at 75% of the simple average of tariff discovered and contracted under competitive bidding process conducted by GUVNL for Non-park based solar projects in the preceding 6-month period, i.e., either April to September or October to March as the case may be, from the commercial operation date (COD) of the project.</li>
<li>In other cases - At 75% of the simple average of tariff discovered and contracted through competitive bidding process conducted by GUVNL for Non-park based solar projects in the preceding 6-month period, i.e., either April to September or October to March as the case may be, from the commercial operation date (COD) of the project. The same shall remain fixed for the entire term of the agreement.</li>
</ol></li>
</ol></li>
<li><b>Banking Charge</b>
<ol>
<li>In case of MSME Manufacturing Enterprises and other than Demand Based Consumers &ndash; Banking charge of Rs. 1.10 /Unit on solar energy consumed by consumer.</li>
<li>In other cases - Banking charge of Rs. 1.50 /Unit on solar energy consumed by consumer.</li>
</ol>
<p>Provided that banking charge shall not be applicable in case of Solar Project for Residential building, Government Building and Solar project set up for compliance of RPO.</p>
<p>For the purpose of applicability of Banking Charges, the solar energy consumption shall be worked out as per the solar generation units recorded in solar energy meter of solar power system during the billing period LESS surplus solar units on which Surplus Injection Compensation is paid by DISCOM.</p></li>
</ol>`,`
<ol class="clauses" start="9">
<li><b>Electricity Duty:</b>
<p>Applicability of Electricity Duty shall be governed as per the Gujarat Electricity Duty Act, 1958 and as amended from time to time.</p></li>
<li><b>Connection Costs:</b>
<p>The Consumer shall bear all costs related to setting up of Solar Photovoltaic System including metering and inter-connection. The Consumer agrees to pay the actual cost of modifications and upgrades to the service line, cost of up gradation of transformer to connect photovoltaic system to the grid in case it is required.</p></li>
<li><b>Inspection, Test, Calibration and Maintenance prior to connection</b>
<p>Before connecting, Consumer shall complete all inspections and tests finalized in consultation with the (Name of the Distribution license) and if required Gujarat Energy Transmission Corporation Limited (GETCO) to which his equipment is connected. Consumer shall make available to UGVCL all drawings, specifications and test records of the project or generating station as the case may be.</p></li>
<li><b>Records:</b>
<p>Each Party shall keep complete and accurate records and all other data required by each of them for the purposes of proper administration of this Agreement and the operation of the Solar PV System.</p></li>
<li><b>Dispute Resolution:</b>
<ol>
<li>All disputes or differences between the Parties arising out of or in connection with this Agreement shall be first tried to be settled through mutual negotiation, promptly, equitably and in good faith.</li>
<li>In the event that such differences or disputes between the Parties are not settled through mutual negotiations within sixty (60) days or mutually extended period, after such dispute arises, then for
<ol type="a">
<li>any dispute in billing pertaining to energy injection and billing amount, it would be settled by the Consumer Grievance Redressal Forum and Electricity Ombudsman.</li>
<li>any other issues pertaining to the Regulations and its interpretation; it shall be decided by the Gujarat Electricity Regulatory Commission following appropriate prescribed procedure.</li>
</ol></li>
</ol></li>
<li><b>Termination</b>
<ol>
<li>The Consumer can terminate agreement at any time by giving Distribution Licensee 90 days prior notice.</li>
<li>Distribution Licensee has the right to terminate Agreement with 30 days prior written notice, if Consumer commits breach of any of the terms of this Agreement and does not remedy the breach within 30 days of receiving written notice from Distribution Licensee of the breach.</li>
<li>Consumer shall upon termination of this Agreement, disconnect the Solar Photovoltaic System from Distribution Licensee&rsquo;s distribution system within one week to the satisfaction of Distribution Licensee.</li>
</ol></li>
</ol>
<p>This provisional agreement is signed as per the provisions of Solar Power Policy- 2021 on provisional basis as an interim arrangement subject to change as per further order / decision of GERC</p>`,`
<p><b>Communication:</b></p>
<p>The names of the officials and their addresses, for the purpose of any communication in relation to the matters covered under this Agreement shall be as under:</p>
<table class="grid boxed comms">
<tr><td class="label">In respect of the UGVCL</td><td>Chief Engineer<br>Uttar Gujarat Vij Company Limited,</td></tr>
<tr><td class="label">In respect of the Consumer</td><td>${o}<br>${s}</td></tr>
</table>
<p>IN WITNESS WHEREOF, the Parties hereto have caused this Agreement to be executed by their authorized officers, and copies delivered to each Party, as of the day and year herein above stated.</p>
<table class="witness">
<tr><td><b>FOR AND ON BEHALF OF UGVCL</b></td><td><b>FOR AND ON BEHALF OF THE PROJECT OWNER</b></td></tr>
<tr><td class="signline">Authorized Signatory</td><td class="signline">Authorized Signatory</td></tr>
<tr><td><b>WITNESSES</b></td><td><b>WITNESSES</b></td></tr>
<tr><td>1. ${U(``,55)}<br>(${U(``,52)})</td><td>1. ${U(``,55)}<br>(${U(``,52)})</td></tr>
<tr><td>2. ${U(``,55)}<br>(${U(``,52)})</td><td>2. ${U(``,55)}<br>(${U(``,52)})</td></tr>
</table>`]}},{id:`sitephotos`,title:`GEDA Site Installation Images`,docType:`geda_site_photos`,noHeader:!0,photos:!0,fields:[`capacity_kw`,`agency`,`consumer_no`,`building`,`address1`,`address2`,`village`,`taluka`,`district`,`geda_reg_no`],pages:(e,{photos:t={},logos:n={}}={})=>{let r=(e,n)=>{let r=t[e.docType];return r?`<div class="photo ${n}" data-photo="${B(e.docType)}" style="background-image:url('${B(r).replace(/&#39;/g,`%27`)}')"></div>`:`<div class="photo ${n}"><span>${B(e.name)}</span></div>`},i=(e,t,n)=>e?`<img class="${n}" src="${B(e)}" alt="${B(t)}">`:`<b>${B(t)}</b>`,a=e.agency&&e.agency===Y(e,`agency`)?Y(e,`agency_address`):``,o=[V(e,`agency`),B(a)].filter(Boolean).join(`, `),s=(e,t)=>`<td class="side"><b>${e}</b><br>${t}</td>`,[c,l,u,d]=S(),f=e=>e.map(e=>`<div class="cell ${e.place}">${r(e,`shot`)}</div>`).join(``),p=`
<div class="logos">${i(n.geda,`GEDA`,`geda-logo`)}<p class="photo-title">SITE INSTALLATION IMAGES FOR SOLAR<br>ROOFTOP SYSTEM ON GOVT. BUILDING</p>${n.agency===null?`<span></span>`:i(n.agency,`WATERSUN`,`agency-logo`)}</div>
<table class="photohead">
<tr class="r1"><td class="label">Project</td><td>Supply &amp; Installation of Grid Connected Solar PV Project on Government Building ${B(Y(e,`project_year`))}</td>${s(`System Capacity`,e.capacity_kw?`${V(e,`capacity_kw`)} kW`:``)}</tr>
<tr><td class="label">Name &amp; Address<br>of Installer</td><td>${o}</td>${s(`Consumer No.`,V(e,`consumer_no`))}</tr>
<tr><td class="label">Name &amp; Address<br>of Project Site</td><td>${V(e,`building`)}<br>${B(q(e))}</td>${s(`GEDA Reg. No.`,V(e,`geda_reg_no`))}</tr>
</table>`;return[`${p}
<p class="photo-heading">INSTALLATION PHOTOGRAPHS</p>
<div class="photos">${f([c,l,u])}</div>`,`${p}
<p class="photo-heading">INVERTER SERIAL NUMBER</p>
<div class="photos single">${f([d])}</div>`]}},{id:`undertaking`,title:`GEDA Undertaking (RE Policy-2023)`,docType:`geda_re_undertaking`,noHeader:!0,fields:[`owner_name`,`owner_designation`,`consumer_no`,`sanctioned_load`,`agreement_date`,`agreement_place`],pages:e=>{let t=/^(\d{4})-(\d{2})-(\d{2})/.exec(C(e.agreement_date)),n=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],r=t?String(Number(t[3])):``,i=t&&n[Number(t[2])-1]||``,a=t?t[1]:``,o=`<u>&nbsp;${r?B(r):`&nbsp;`.repeat(6)}&nbsp;</u> day of <u>&nbsp;${i?B(i):`&nbsp;`.repeat(16)}&nbsp;</u> ${a?B(a):`&nbsp;`.repeat(8)}`,s=U(V(e,`owner_name`),60);return[`
<div class="undertaking">
<h1 class="plain-title">UNDERTAKING</h1>
<div class="stamp-space"></div>
<p class="to"><b>To,<br>The Director,<br>Gujarat Energy Development Agency<br>4th Floor, Udyog Bhavan, Block No 11-12, Sector 11,<br>Gandhinagar, Gujarat - 382010.</b></p>
<p class="sub"><b>Sub : Undertaking for opting into the Gujarat Renewable Energy Policy-2023 and to be bound by all provisions decided by the Gujarat Electricity Regulatory Commission (GERC).</b></p>
<p class="body">I/We, <b>${s}</b>, hereby undertake to comply with all the provisions of the Gujarat Renewable Energy Policy-2023 and the GERC regulations issued from time to time. We understand that we are bound by all the provisions that are decided by the GERC.</p>
<p class="body">We understand that the GERC has not yet issued regulations regarding the applicability of Open Access charges and losses, Energy Accounting, Banked Energy, Banking Charges, Peak Charges, and other charges under the Gujarat Renewable Energy Policy-2023. However, we agree to be bound by whatever regulations the GERC issues in the future.</p>
<p class="body">We further undertake that we are bound by all the provisions, rules, and regulations that may be decided by the Gujarat Electricity Regulatory Commission (GERC), even if those provisions, rules, and regulations impact the payback or return on investment of the project.</p>
<div class="facts">
<p><b>Consumer No :-</b> ${U(V(e,`consumer_no`),45)}</p>
<p><b>Sanctioned Load / Contract Demand (in kW):</b> ${U(V(e,`sanctioned_load`),20)}</p>
<p><b>Name:-</b> <b>${s}</b></p>
<p><b>Designation:-${U(V(e,`owner_designation`),45)}</b></p>
<p><b>Dated this ${o}</b></p>
<p><b>Solemnly affirmed at ${U(V(e,`agreement_place`),35)} (this ${o})</b></p>
<p><b>BEFORE ME (NOTARY)</b></p>
<p><b>Date: ${t?`${B(r.padStart(2,`0`))}-${B(i)}-${B(a)}`:U(``,35)}</b></p>
</div>
</div>`]}},{id:`quarterly`,title:`GEDA Quarterly Maintenance Report`,docType:`geda_quarterly_report`,fields:`report_date.service_from.service_to.check_cleaning.check_wiring.check_fuse.difficulties.repair_action.working.not_working_reason.last_reading_date.reading_date.solar_last.solar_now.inverter_last.inverter_now.bi_import.bi_export.ac_watt.irradiance.module_area.module_efficiency.pr_reason.building.address1.address2.village.taluka.district.consumer_no.geda_reg_no.agency.work_order.capacity_kw.commission_date.meter_date.inverter_make.inverter_serial.inverter_kw.inverter_count.ac_kw.module_make.panel_serials.module_wp.module_count`.split(`.`),pages:e=>{let t=t=>V(e,t),n=(n,r)=>e[n]?`${t(n)}${/^[\d.]+$/.test(e[n])?` ${r}`:``}`:``,r=e=>`<table class="grid half">${e.map(([e,t])=>`<tr><td>${e}</td><td>${t}</td></tr>`).join(``)}</table>`,i=t=>`${C(e.working).toUpperCase()===t?`&#9745;`:`&#9744;`} ${t}`,a=(n,r,i)=>`<tr><td>${n}</td><td>${t(r)}</td><td>${t(i)}</td><td>${Q(e[r],e[i])}</td><td>${pe(e[r],e[i],e.capacity_kw)}</td></tr>`,o=me(e),s=e.service_from||e.service_to?`${t(`service_from`)} to ${t(`service_to`)}`:``;return[`
<p class="center"><b>9. Annexure-9: <u>Quarterly Maintenance &amp; Servicing Report Format</u></b><br><i>(GOVT BUILDINGS PROJECTS YEAR ${B(Y(e,`project_year`))} CAPACITY RANGE 01 TO 06 KW)</i><br>(To be submitted on end of each quarter)</p>
<p class="right">Date: ${U(t(`report_date`),30)}</p>
<p><b><i>DETAILS OF SOLAR PHOTOVOLTAIC SYSTEM INSTALLED</i></b></p>
<p class="section">1. Details of Beneficiary</p>
${r([[`Name of Beneficiary`,t(`building`)],[`Address`,B(K([e.address1,e.address2,e.village]))],[`Taluka`,t(`taluka`)],[`District`,t(`district`)],[`DISCOM Consumer No.`,t(`consumer_no`)],[`GEDA Registration No.`,t(`geda_reg_no`)]])}
<p class="section">2. Details of EPC Agency</p>
${r([[`Name of Agency`,t(`agency`)],[`Work Order No. &amp; Date`,t(`work_order`)],[`Solar System Capacity (kW)`,t(`capacity_kw`)],[`Date of Commissioning`,t(`commission_date`)],[`Servicing Period (From &ndash; To)`,s]])}
<p class="section">3. Technical Details</p>
<table class="grid boxed tech">
<tr><th>Particulars</th><th>Make and Model number</th><th class="wide">Serial no</th><th>Rated Capacity</th><th>Nos.</th><th>Total rated capacity</th></tr>
<tr><td><b>Inverter (AC)</b></td><td>${t(`inverter_make`)}</td><td class="serial">${t(`inverter_serial`)}</td><td>${n(`inverter_kw`,`kW`)}</td><td>${t(`inverter_count`)}</td><td>${n(`ac_kw`,`kW`)}</td></tr>
<tr><td><b>PV Module (DC)</b></td><td>${t(`module_make`)}</td><td class="serial">${t(`panel_serials`)}</td><td>${n(`module_wp`,`Wp`)}</td><td>${t(`module_count`)}</td><td>${n(`capacity_kw`,`kWp`)}</td></tr>
</table>
<p class="section">4. Check of the System</p>
<table class="grid half">
<tr><th>Particular</th><th>Status</th></tr>
<tr><td>Cleaning of Dust from SPV Panels</td><td>${t(`check_cleaning`)}</td></tr>
<tr><td>Interconnection of Modules, PCU etc.</td><td>${t(`check_wiring`)}</td></tr>
<tr><td>Fuse in Distribution Boxes, Switches</td><td>${t(`check_fuse`)}</td></tr>
</table>
<table class="grid findings">
<tr class="tall"><td>5. Difficulties in Operation / Problem Faced by User (if any) :</td><td>${t(`difficulties`)}</td></tr>
<tr class="tall"><td>6. Diagnosis Details / Repair Action:</td><td>${t(`repair_action`)}</td></tr>
<tr><td>7. Is the System Working Satisfactorily? :</td><td>${i(`YES`)} &nbsp;&nbsp; ${i(`NO`)}</td></tr>
<tr class="tall"><td>7.1 - If NO, Reason &amp; Suggested Remedies:</td><td>${t(`not_working_reason`)}</td></tr>
</table>`,`
<p><b><i>8. GENERATION READING OF GRID CONNECTED SYSTEM ON THE DATE OF THE REPORT:</i></b><br><b><i>METER INSTALLATION DATE:</i></b> ${U(t(`meter_date`)||t(`install_date`),60)}</p>
<table class="grid readings">
<tr><td>Metering Point</td><td>Last quarter reading (kWh)<br>Date: ${U(t(`last_reading_date`),16)}</td><td>Present quarter reading (kWh)<br>Date: ${U(t(`reading_date`),16)}</td><td>Difference in kWh</td><td>Quarterly CUF (%)</td></tr>
${a(`Meter reading at Solar Meter (in kWh)`,`solar_last`,`solar_now`)}
${a(`Solar generation reading at Inverter (in kWh)`,`inverter_last`,`inverter_now`)}
</table>
<p>Meter Reading of Bi-Directional Meter (Import) (In KWh): ${t(`bi_import`)}<br>Meter Reading of Bi-Directional Meter (Export) (In KWh): ${t(`bi_export`)}<br><b>Formula for Quarterly Capacity Utilisation Factor</b>(CUF):<br>&nbsp;&nbsp;&nbsp;= Energy measured (difference in kWh) / (90*24*installed <b>capacity</b> of the <b>plant</b>)</p>
<p><b><i>9. PERFORMANCE RATIO OF GRID CONNECTED SYSTEM:</i></b><br>Calculation of Performance Ratio:</p>
${W([[`Instantaneous AC Power in Watt at Inverter`,t(`ac_watt`)],[`Instantaneous Irradiance (Watt/m<sup>2</sup>)`,t(`irradiance`)],[`Module Area (m<sup>2</sup>)`,t(`module_area`)],[`Total number of modules`,t(`module_count`)],[`Module Efficiency in %`,t(`module_efficiency`)],[`Performance Ratio of the System (If PR is less than 70% than technical reason should be given)`,[o&&`${o}%`,t(`pr_reason`)].filter(Boolean).join(`<br>`)]])}
<p>Calculation of Performance Ratio: <i>Formula</i> PR (%) = [Instantaneous AC Power (W)] / [Irradiance (W/m&sup2;) &times; Module Area (m&sup2;) &times; No. of Modules &times; Module Efficiency] &times; 100.</p>
<div class="sign two"><div>Head/ Representative of the office<br>Signature with seal</div><div>Agency Representative Name<br>Signature with seal</div></div>
<div class="note"><p>Note: At end of 10 year following Document will have to submit with last Quarterly Maintenance and Servicing Report(QMR)</p>
<ol><li>Photograph of Solar Rooftop System:- Yes/ No</li><li>Instantaneous AC Power in Kilo Watt at Inverter (Kw):-</li><li>Photograph of Inverter Generation E &ndash;total ( KWh)</li><li>Photograph of irradiation of solar system by pyrometer (Kw/m2)</li><li>Photograph of Solar Meter Generation (Kwh)</li><li>Photograph of Bi Directional Meter Import reading ( Kwh)</li><li>Photograph of Bi Directional Meter Export reading ( Kwh)</li><li>Latest electricity bill of beneficiary</li><li>Performance Satisfactorily letter duly signed and sealed by the beneficiary against 10 years CMC Completion of Solar Rooftop System</li></ol></div>`]}}],he=`
@page { size: A4 portrait; margin: 10mm 18mm 16mm; }
* { box-sizing: border-box; }
body { margin: 0; font-family: 'Times New Roman', Times, serif; font-size: 12pt; color: #000; line-height: 1.45; }
.page { page-break-after: always; break-after: page; }
.page:last-child { page-break-after: auto; break-after: auto; }
h1 { font-size: 15pt; text-align: center; margin: 0 0 10pt; text-decoration: underline; }
h2 { font-size: 13pt; text-align: center; margin: 0 0 8pt; }
p { margin: 0 0 9pt; text-align: justify; }
.right { text-align: right; }
.subject { font-weight: bold; padding-left: 12mm; }
table { width: 100%; border-collapse: collapse; margin: 6pt 0 12pt; }
.grid td { border: 1px solid #000; padding: 5pt 6pt; vertical-align: top; }
.grid .no { width: 9mm; text-align: center; }
.grid .label { width: 48%; }
.plain td { padding: 5pt 4pt; vertical-align: top; }
.plain .label { width: 42%; font-weight: bold; }
.line { display: inline-block; border-bottom: 1px solid #000; height: 1em; vertical-align: bottom; }
.sign { margin-top: 26mm; font-weight: bold; font-size: 11pt; }
.sign.two { display: flex; justify-content: space-between; gap: 14mm; }
.sign.two div { width: 46%; }
.sign.two div:last-child { text-align: right; }
.gap { margin-top: 14mm; }
.letterhead { display: block; width: 100%; margin: 0 0 3mm; }
/* Partner stationery, measured on their A4 artwork; logo 15% smaller than theirs (2026-12-28). */
.page.stationery { position: relative; padding-top: 30mm; padding-bottom: 42mm; }
.stationery > img, .stationery-line { position: absolute; }
.stationery-line { left: 0; top: 19.4mm; width: 120.5mm; height: 0; border-top: 2mm solid #00a651; }
.stationery-logo { right: 9.7mm; top: 10.4mm; width: 77mm; }
.stationery-bottom { left: 0; bottom: 0; width: 210mm; }
.stationery p { margin: 0 0 2.4mm; line-height: 1.38; }
.stationery .stamp { width: 55mm; margin: 1mm 0; }
.stationery > .fit { position: relative; }
.page > .fit > div > :first-child:not(.letterhead) { margin-top: 6mm; }
/* More room above and below the text (Mahvish 2026-12-20: text looked joined to the lines). */
.details .grid td, .completion .grid td { padding: 4pt 6pt; }
.selfcert { font-size: 11pt; line-height: 1.3; }
.selfcert h1 { font-size: 14pt; margin-bottom: 6pt; }
.selfcert p { margin-bottom: 5pt; }
.selfcert table { margin: 3pt 0 6pt; }
.selfcert .consumer td { height: 8mm; padding: 3pt 5pt; }
.selfcert ol.alpha li { margin-bottom: 3pt; }
.boxed td, .boxed th { border: 1px solid #000; padding: 5pt 6pt; vertical-align: top; }
.boxed th { font-weight: bold; text-align: center; }
.boxed .label { font-weight: bold; }
.compact td, .compact th { padding: 2.5pt 5pt; }
.consumer td { width: 50%; height: 12mm; }
/* Undertaking (2026-12-20), as the client's file: plain bold title, space for the stamp paper, bold facts. */
/* Arial, as the client's file (Mahvish, 2026-12-20: did not like Times on this paper). */
.undertaking { font-family: Arial, Helvetica, sans-serif; font-size: 10.5pt; }
.undertaking .plain-title { text-decoration: none; font-size: 15pt; margin: 2mm 0 0; }
.undertaking .stamp-space { height: 30mm; }
.undertaking .to { line-height: 1.5; text-align: left; margin-bottom: 4mm; }
.undertaking .sub { text-align: left; margin-bottom: 4mm; }
.undertaking .body { font-size: 10.5pt; line-height: 1.4; margin-bottom: 2mm; }
.undertaking .facts { margin-top: 3mm; }
.undertaking .facts p { margin: 0 0 3mm; text-align: left; }
.normal { font-weight: normal; }
.serial { word-break: break-all; }
.serials .no { width: 22mm; }
.tests td { width: 50%; }
.selfcert .compact .label { width: 30%; }
.center { text-align: center; }
.indent { text-indent: 14mm; }
.section { font-weight: bold; margin: 8pt 0 3pt; }
ol.alpha { list-style: lower-alpha; margin: 0 0 9pt; padding-left: 9mm; }
ol.alpha li { margin-bottom: 5pt; text-align: justify; }
.plain-sign { font-weight: normal; margin-top: 10mm; }
.plain-sign div:last-child { text-align: left; }
.agreement { font-size: 10.5pt; line-height: 1.32; }
.agreement h2 { font-size: 13pt; margin: 8pt 0 10pt; }
.agreement p { margin: 0 0 7pt; }
.agreement ul, .agreement ol { margin: 0 0 7pt; padding-left: 8mm; text-align: justify; }
.agreement li { margin-bottom: 4pt; }
.agreement ol ol { list-style: lower-roman; }
.agreement ol ol ol { list-style: lower-alpha; }
.agreement li.continued { list-style: none; }
.options { padding-left: 14mm; }
.small { font-size: 10pt; padding-left: 14mm; }
.comms .label { width: 38%; }
.witness td { width: 50%; vertical-align: top; padding: 4pt 4pt 10pt; border: 0; }
.witness .signline { padding-top: 16mm; }
.logos { display: flex; justify-content: space-between; align-items: center; margin: 0 0 3mm; }
.logos .agency-logo { width: 52mm; }
.logos .geda-logo { width: 19mm; }
.photo-title { text-align: center; font-weight: bold; font-size: 12pt; line-height: 1.3; margin: 0; }
.photohead { margin: 0 0 3mm; table-layout: fixed; }
.photohead td { border: 1px solid #000; font-size: 7.5pt; line-height: 1.3; padding: 3pt 5pt; vertical-align: middle; height: 18mm; }
.photohead .r1 td { height: 15mm; }
.photohead .label, .photohead .side { background: #f1f1f1; }
.photohead .label { width: 19%; font-weight: bold; }
.photohead .side { width: 22%; }
.photo-heading { text-align: center; font-weight: bold; font-size: 9pt; margin: 0 0 2mm; }
/* Page 1 (2026-12-27): two photos stacked on the left, the third tall on the right. Page 2: the inverter serial alone. */
.photos { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; height: 196mm; border: 1px solid #000; }
.photos.single { grid-template-columns: 1fr; grid-template-rows: 1fr; }
/* The client's "Plant photo (3).docx" (2026-12-26): title between the logos, Arial, small margins, big photos, so the
   inverter serial number reads on paper. */
.page:has(.sitephotos) { padding: 6mm 8mm 4mm; }
.sitephotos { font-family: Arial, Helvetica, sans-serif; }
.page > .fit > div.sitephotos > .logos { margin-top: 0; }
.photos .cell { display: flex; flex-direction: column; min-width: 0; min-height: 0; border: 1px solid #000; margin: -0.5px; }
/* No caption over the photos (Sandeep, 2026-12-20: "Photo me jo wording likha he vo hata do"); a missing photo's box still names it. */
.photos .cell .photo { margin: 1mm; }
.photos .p1 { grid-column: 1; grid-row: 1; }
.photos .p2 { grid-column: 1; grid-row: 2; }
.photos .p3 { grid-column: 2; grid-row: 1 / span 2; }
.photos .p4 { grid-column: 1; grid-row: 1; }
/* The whole photo, never cut (client, 2026-12-23: the LA and plant photos were cut). Was cover, 2026-12-20. */
.photo { flex: 1; overflow: hidden; background: #fff no-repeat center / contain; display: flex; align-items: center; justify-content: center; min-width: 0; min-height: 0; margin: 0 1mm 1mm; }
.quarterly { font-size: 10pt; line-height: 1.25; }
.quarterly p { margin-bottom: 4pt; }
.quarterly .section { margin: 4pt 0 2pt; }
.quarterly table { margin: 2pt 0 5pt; }
.quarterly td, .quarterly th { border: 1px solid #000; padding: 1.5pt 5pt; }
.quarterly .half td { width: 50%; }
.quarterly .tech { table-layout: fixed; }
.quarterly .tech .wide { width: 42%; }
.quarterly .tech .serial { font-size: 7.5pt; word-break: normal; overflow-wrap: anywhere; }
.quarterly .findings td:first-child { width: 37%; }
.quarterly .findings .tall td { height: 11mm; vertical-align: middle; }
.quarterly .readings td:first-child { width: 30%; }
.quarterly .sign { margin-top: 20mm; }
.quarterly .sign.two div { text-align: center; }
.quarterly .note { margin-top: 5mm; font-weight: bold; font-size: 9.5pt; }
.quarterly .note ol { margin: 0; padding-left: 10mm; }
.photo span { font-size: 9pt; color: #777; padding: 4mm; text-align: center; }
`,ge=`
@media screen {
  body { background: #f5f5f4; padding: 16px 0; }
  .page { width: 210mm; min-height: 297mm; margin: 0 auto 16px; padding: 10mm 18mm 16mm; background: #fff; box-shadow: 0 1px 6px rgba(0,0,0,.12); }
}`,_e=`
body { margin: 0; background: #fff; }
.page { width: 210mm; height: 297mm; padding: 10mm 18mm 16mm; overflow: hidden; background: #fff; }`,ve=`
@page { size: A4 portrait; margin: 0; }
* { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; background: #fff; }
/* 7mm spare below (2026-12-26): at 296mm a real print put a blank sheet after every page. Same text area: 270mm. */
.page { width: 210mm; height: 290mm; padding: 10mm 18mm 10mm; overflow: hidden; background: #fff; }`,ye=(e,t,n=`GEDA papers`,{screen:r=!1,capture:i=!1,print:a=!1,header:o=``,photos:s={},logos:c={},stationery:l=null}={})=>{let u=o?`<img class="letterhead" src="${B(o)}" alt="">`:``,d=l?`<i class="stationery-line"></i><img class="stationery-logo" src="${B(l.logo)}" alt=""><img class="stationery-bottom" src="${B(l.footer)}" alt="">`:``,f=$.filter(t=>e.includes(t.id)).flatMap(e=>e.pages(t,{photos:s,logos:c,stamp:l?.stamp}).map(t=>{let n=d&&e.id===`structural`;return`<div class="page${n?` stationery`:``}">${n?d:``}<div class="fit"><div class="${e.id}">${e.noHeader?``:u}${t}</div></div></div>`})),p=r?`<script>function fit(){var p=document.querySelector(".page");if(!p)return;document.body.style.zoom=1;var z=Math.min(1,(window.innerWidth-24)/p.offsetWidth);document.body.style.zoom=z;}addEventListener("load",fit);addEventListener("resize",fit);<\/script>`:``;return`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${B(n)}</title><style>${he}${r?ge:``}${i?_e:``}${a?ve:``}</style></head><body>${f.join(``)}${p}</body></html>`},be=(e,t)=>[t,e.building||`Customer`,e.consumer_no].map(C).filter(Boolean).join(`_`).replace(/[^a-zA-Z0-9_-]+/g,`_`),xe=e=>$.find(t=>t.id===e),Se={completion:[`project_year`],details:[`project_year`],installation:[`project_year`,`tender_ref`],structural:[`project_year`],selfcert:[],agreement:[],sitephotos:[`project_year`,`agency`,`agency_address`],undertaking:[],quarterly:[`project_year`]},Ce=(e,t={},n=null)=>{let r=I(t,n);return(xe(e)?.fields||[]).filter(e=>R(r[e])).map(e=>D[e])},we=(e,t={},n=null)=>{let r=L(t,n),i=(xe(e)?.fields||[]).map(e=>D[e]),a=i.filter(e=>F(e.key)!==`fill`),o=a.filter(e=>R(r[e.key]));return{typed:i.filter(e=>F(e.key)===`fill`),mapped:[...o,...a.filter(e=>!o.includes(e))],blank:o.length}},Te=(e,t={},n=null)=>{let r=L(t,n);return Ce(e,t,n).filter(e=>R(r[e.key])).length};Object.fromEntries($.map(e=>[e.docType,e.title]));export{r as C,_ as D,v as E,te as O,l as S,y as T,oe as _,Se as a,o as b,M as c,L as d,Te as f,F as g,S as h,$ as i,j as l,ye as m,E as n,A as o,be as p,ne as r,N as s,re as t,we as u,de as v,s as w,ee as x,n as y};