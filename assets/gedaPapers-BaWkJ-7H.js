var e=[{key:`project_year`,label:`Project year`,value:`2026-27`},{key:`tender_ref`,label:`GEDA tender ref no.`,value:`GEDA/Solar/2026-27/06 dt.02-06-2026 (n procure Tender Id- 310513)`},{key:`work_order`,label:`GEDA work order no. and date`,value:`GEDA/GB-Solar/2026-27/10/OW/7025 dt. 30-10-2026`,hint:`Ends with the date (dd-mm-yyyy).`},{key:`agency`,label:`Installer agency`,value:`Watersun Electrical Solutions Pvt Ltd`},{key:`agency_address`,label:`Agency address`,value:`Plot No. 40, Kandla Highway, GIDC, Radhanpur, Gujarat - 385340`},{key:`signer_name`,label:`Signed by (name)`,value:`Sandipkumar Jayantilal Trivedi`},{key:`signer_designation`,label:`Signatory designation`,value:`Director`},{key:`module_type`,label:`Type of PV modules`,value:`Mono PERC Bifacial`},{key:`inverter_count`,label:`Total no. of inverters`,value:`1`},{key:`agreement_place`,label:`GEB agreement made at (place)`,value:`Radhanpur`},{key:`grid_voltage`,label:`Grid voltage (GEB agreement)`,value:`230`}],t=Object.fromEntries(e.map(e=>[e.key,e.value])),n={...t},r=`map.`,i={},a=(e=[])=>{let r={...t},a={};return(e||[]).forEach(e=>{let n=String(e?.value??``).trim();!e||!n||(e.key in t?r[e.key]=n:String(e.key).startsWith(`map.`)&&n!=="default"&&(a[e.key.slice(4)]=n))}),n=r,i=a,n},o=e=>i[e]||``,s=e=>n[e]??t[e]??``,c=e=>t[e]??``,l=`geda_papers`;c(`project_year`),c(`tender_ref`),c(`agency`),c(`work_order`),c(`agency_address`),c(`module_type`),c(`inverter_count`),c(`agreement_place`),c(`grid_voltage`);var u=(e=s(`work_order`))=>{let t=/(\d{2})-(\d{2})-(\d{4})\s*$/.exec(String(e||``).trim());return t?`${t[3]}-${t[2]}-${t[1]}`:``},d=[{docType:`install_plant_photo`,name:`Plant Photo`,label:`Plant photo`,place:`p1`},{docType:`install_system_far`,name:`System no dur thi photo`,label:`Photo no 10`,place:`p2`},{docType:`install_la`,name:`LA`,label:`Photo No 2`,place:`p3`},{docType:`install_inverter_serial`,name:`Inverter serial number photo`,label:`Inverter Serial number photo`,place:`p4`}],f=e=>e==null?``:String(e).trim(),p=e=>(Array.isArray(e.panel_serial_no)?e.panel_serial_no:String(e.panel_serial_no||``).split(/[\n,;]+/)).map(f).filter(Boolean),m=e=>e&&e.lat!==null&&e.lat!==void 0&&e.lng!==null&&e.lng!==void 0&&Number.isFinite(Number(e.lat))&&Number.isFinite(Number(e.lng))?`${Number(e.lat).toFixed(6)}, ${Number(e.lng).toFixed(6)}`:``,h=[{key:`building`,label:`Name of government building`,card:e=>f(e.customer_name)},{key:`address1`,label:`Address 1`,card:e=>f(e.full_address)},{key:`address2`,label:`Address 2`},{key:`village`,label:`Village`,card:e=>f(e.villages)},{key:`taluka`,label:`Taluka`,card:e=>f(e.sub_divisions)},{key:`district`,label:`District`,card:e=>f(e.district)},{key:`phone`,label:`Beneficiary phone`,card:e=>f(e.phone_number)},{key:`email`,label:`Beneficiary email`,card:e=>f(e.email_address)},{key:`lat_lng`,label:`Latitude and longitude`,card:(e,t)=>m(t)},{key:`consumer_no`,label:`Consumer no.`,card:e=>f(e.consumer_no)},{key:`geda_reg_no`,label:`GEDA registration no.`,card:e=>f(e.registration_no)||f(e.feasibility_no)},{key:`geda_reg_date`,label:`GEDA registration date`,type:`date`,card:e=>f(e.registration_date)},{key:`work_order`,label:`GEDA work order no. and date`,card:()=>s(`work_order`)},{key:`agency`,label:`Installer agency`,card:()=>s(`agency`)},{key:`capacity_kw`,label:`Solar PV capacity (kW)`,card:e=>f(e.system_capacity_kwp)},{key:`install_date`,label:`Date of system installation`,type:`date`,card:e=>f(e.installation_date)},{key:`module_type`,label:`Type of PV modules`,card:()=>s(`module_type`)},{key:`module_make`,label:`Make of PV modules`,card:e=>f(e.module_brand)},{key:`module_wp`,label:`Capacity of each module (Wp)`,card:e=>f(e.module_wp)},{key:`module_count`,label:`Total no. of modules`,card:e=>f(e.no_of_modules)},{key:`inverter_make`,label:`Type and make of inverter`,card:e=>f(e.inverter_make)},{key:`inverter_kw`,label:`Capacity of each inverter (kW)`},{key:`inverter_count`,label:`Total no. of inverters`,card:()=>s(`inverter_count`)},{key:`ac_kw`,label:`Total capacity (AC)`},{key:`solar_meter_make`,label:`Solar meter make`},{key:`solar_meter_no`,label:`Solar meter serial no.`},{key:`bi_meter_make`,label:`Bi-directional meter make`},{key:`bi_meter_no`,label:`Bi-directional meter serial no.`},{key:`meter_date`,label:`Date of meter installation`,type:`date`,card:e=>f(e.installation_date)},{key:`remarks`,label:`Remarks`},{key:`signer_name`,label:`Signed by (name)`,card:()=>s(`signer_name`)},{key:`signer_designation`,label:`Designation`,card:()=>s(`signer_designation`)},{key:`letter_date`,label:`Date of the undertaking`,type:`date`,card:e=>f(e.material_delivery_date)},{key:`module_voltage`,label:`Module voltage`},{key:`inverter_voltage`,label:`Inverter voltage`},{key:`inverter_serial`,label:`Inverter serial no.`,card:e=>f(e.inverter_serial_no)},{key:`panel_serials`,label:`Panel serial nos. (comma between)`,card:e=>p(e).join(`, `)},{key:`earth_tester_no`,label:`Earth tester serial no.`},{key:`megger_no`,label:`Megger serial no. and voltage`},{key:`earth_pits`,label:`Earth pit values, pits 1 to 4 (comma between)`},{key:`insulation`,label:`Insulation resistance`},{key:`phase_phase`,label:`Phase to phase`},{key:`phase_earth`,label:`Phase to earth`},{key:`agreement_place`,label:`Agreement made at (place)`,card:()=>s(`agreement_place`)},{key:`agreement_date`,label:`Agreement date`,type:`date`,card:()=>u()},{key:`grid_voltage`,label:`Connected with the grid at (voltage level)`,card:()=>s(`grid_voltage`)},{key:`sanctioned_load`,label:`Sanctioned load / contract demand (kW)`}],g=Object.fromEntries(h.map(e=>[e.key,e])),_=e=>({get:t=>f(t[e])}),v=[{id:`card:customer_name`,group:`Customer card`,label:`Customer name`,..._(`customer_name`)},{id:`card:full_address`,group:`Customer card`,label:`Full address`,..._(`full_address`)},{id:`card:villages`,group:`Customer card`,label:`Village`,..._(`villages`)},{id:`card:sub_divisions`,group:`Customer card`,label:`Tehsil / Sub Division`,..._(`sub_divisions`)},{id:`card:district`,group:`Customer card`,label:`District`,..._(`district`)},{id:`card:pincode`,group:`Customer card`,label:`Pincode`,..._(`pincode`)},{id:`card:phone_number`,group:`Customer card`,label:`Phone`,..._(`phone_number`)},{id:`card:email_address`,group:`Customer card`,label:`Email`,..._(`email_address`)},{id:`card:consumer_no`,group:`Customer card`,label:`Consumer no.`,..._(`consumer_no`)},{id:`card:folder_no`,group:`Customer card`,label:`File no.`,..._(`folder_no`)},{id:`calc:geda_reg_no`,group:`Customer card`,label:`Registration no. (else Feasibility no.)`,get:e=>f(e.registration_no)||f(e.feasibility_no)},{id:`card:feasibility_no`,group:`Customer card`,label:`Feasibility no.`,..._(`feasibility_no`)},{id:`card:system_capacity_kwp`,group:`Customer card`,label:`Capacity (kWp)`,..._(`system_capacity_kwp`)},{id:`card:module_brand`,group:`Customer card`,label:`Panel make`,..._(`module_brand`)},{id:`card:module_wp`,group:`Customer card`,label:`Panel Wp`,..._(`module_wp`)},{id:`card:no_of_modules`,group:`Customer card`,label:`No. of panels`,..._(`no_of_modules`)},{id:`calc:panel_serials`,group:`Customer card`,label:`Panel serial nos.`,get:e=>p(e).join(`, `)},{id:`card:inverter_make`,group:`Customer card`,label:`Inverter make`,..._(`inverter_make`)},{id:`card:inverter_serial_no`,group:`Customer card`,label:`Inverter serial no.`,..._(`inverter_serial_no`)},{id:`calc:site`,group:`Customer card`,label:`Site location (latitude, longitude)`,get:(e,t)=>m(t)},{id:`card:registration_date`,group:`Dates`,label:`Registration date`,type:`date`,..._(`registration_date`)},{id:`card:material_delivery_date`,group:`Dates`,label:`Material delivery date`,type:`date`,..._(`material_delivery_date`)},{id:`card:installation_date`,group:`Dates`,label:`Installation date`,type:`date`,..._(`installation_date`)},{id:`stage:discom_agreement_date`,group:`Dates`,label:`Agreement execution date (DISCOM Submission)`,type:`date`,get:e=>f(e.stages_remarks?.discom_agreement_date)},{id:`calc:work_order_date`,group:`Dates`,label:`Work order date (Document values)`,type:`date`,get:()=>u()},...e.map(e=>({id:`fixed:${e.key}`,group:`Document values`,label:e.label,get:()=>s(e.key)})),{id:`fill`,group:`Other`,label:`Typed under Fill`,get:()=>``}],y=Object.fromEntries(v.map(e=>[e.id,e])),b=[{id:`date`,label:`Dates`},{id:`place`,label:`Place and address`},{id:`customer`,label:`Customer and registration`},{id:`system`,label:`System`},{id:`agency`,label:`Agency and signer`},{id:`typed`,label:`Typed under Fill`}],x={geda_reg_date:`date`,install_date:`date`,meter_date:`date`,letter_date:`date`,agreement_date:`date`,address1:`place`,address2:`place`,village:`place`,taluka:`place`,district:`place`,agreement_place:`place`,building:`customer`,phone:`customer`,email:`customer`,consumer_no:`customer`,geda_reg_no:`customer`,capacity_kw:`system`,module_type:`system`,module_make:`system`,module_wp:`system`,module_count:`system`,inverter_make:`system`,inverter_count:`system`,inverter_serial:`system`,panel_serials:`system`,lat_lng:`system`,grid_voltage:`system`,work_order:`agency`,agency:`agency`,signer_name:`agency`,signer_designation:`agency`},S={"card:registration_date":`date`,"card:material_delivery_date":`date`,"card:installation_date":`date`,"stage:discom_agreement_date":`date`,"calc:work_order_date":`date`,"card:full_address":`place`,"card:villages":`place`,"card:sub_divisions":`place`,"card:district":`place`,"card:pincode":`place`,"fixed:agreement_place":`place`,"fixed:agency_address":`place`,"card:customer_name":`customer`,"card:phone_number":`customer`,"card:email_address":`customer`,"card:consumer_no":`customer`,"card:folder_no":`customer`,"calc:geda_reg_no":`customer`,"card:feasibility_no":`customer`,"card:system_capacity_kwp":`system`,"card:module_brand":`system`,"card:module_wp":`system`,"card:no_of_modules":`system`,"calc:panel_serials":`system`,"card:inverter_make":`system`,"card:inverter_serial_no":`system`,"calc:site":`system`,"fixed:module_type":`system`,"fixed:inverter_count":`system`,"fixed:grid_voltage":`system`,"fixed:project_year":`agency`,"fixed:tender_ref":`agency`,"fixed:work_order":`agency`,"fixed:agency":`agency`,"fixed:signer_name":`agency`,"fixed:signer_designation":`agency`},C=e=>x[e]||`typed`,w=(e,t=``)=>{let n=C(e)===`typed`?`system`:C(e);return v.filter(e=>e.id===`fill`||S[e.id]===n||e.id===t)},T={building:`card:customer_name`,address1:`card:full_address`,village:`card:villages`,taluka:`card:sub_divisions`,district:`card:district`,phone:`card:phone_number`,email:`card:email_address`,lat_lng:`calc:site`,consumer_no:`card:consumer_no`,geda_reg_no:`calc:geda_reg_no`,geda_reg_date:`card:registration_date`,work_order:`fixed:work_order`,agency:`fixed:agency`,capacity_kw:`card:system_capacity_kwp`,install_date:`card:installation_date`,module_type:`fixed:module_type`,module_make:`card:module_brand`,module_wp:`card:module_wp`,module_count:`card:no_of_modules`,inverter_make:`card:inverter_make`,inverter_count:`fixed:inverter_count`,meter_date:`card:installation_date`,signer_name:`fixed:signer_name`,signer_designation:`fixed:signer_designation`,letter_date:`card:material_delivery_date`,inverter_serial:`card:inverter_serial_no`,panel_serials:`calc:panel_serials`,agreement_place:`fixed:agreement_place`,agreement_date:`calc:work_order_date`,grid_voltage:`fixed:grid_voltage`},E=e=>T[e]||`fill`,D=e=>y[o(e)]?o(e):E(e),O=(e,t,n)=>{let r=y[o(e.key)];if(!r)return e.card?e.card(t||{},n):``;let i=r.get(t||{},n);return r.type===`date`&&e.type!==`date`?P(i):i},k=e=>{let t=e?.geda_papers;if(!t)return{};if(typeof t==`string`)try{return JSON.parse(t)||{}}catch{return{}}return typeof t==`object`?t:{}},A=(e={},t=null)=>Object.fromEntries(h.map(n=>[n.key,O(n,e,t)])),j=(e={},t=null)=>{let n=A(e,t),r=k(e);return Object.fromEntries(h.map(({key:e})=>[e,e in r?f(r[e]):n[e]]))},M=(e,t={},n=null)=>{let r=A(t,n),i={};return h.forEach(({key:t})=>{let n=f(e?.[t]);n!==r[t]&&(i[t]=n)}),i},N=e=>f(e)===``,P=e=>{let t=/^(\d{4})-(\d{2})-(\d{2})/.exec(f(e));return t?`${t[3]}-${t[2]}-${t[1]}`:f(e)},F=e=>f(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),I=(e,t)=>F(g[t]?.type===`date`?P(e[t]):e[t]),L=(...e)=>e.map(e=>F(e)).filter(Boolean).join(` &amp; `),R=(e,t=40)=>e||`<span class="line" style="min-width:${t}mm"></span>`,z=e=>`<table class="grid">${e.map(([e,t],n)=>`<tr><td class="no">${n+1}</td><td class="label">${e}</td><td class="value">${t||``}</td></tr>`).join(``)}</table>`,B=`<div class="sign two"><div>Name, Designation and Signature of the Solar Rooftop System Installer /Supplier Agency with seal</div><div>Name &amp; Signature of beneficiary with seal along with Designation</div></div>`,V=`<div class="sign"><div>Name, Designation and Signature of the Solar Rooftop System Installer /Supplier Agency with seal</div></div>`,H=e=>e.map(f).filter((e,t,n)=>e&&n.findIndex(t=>t.toLowerCase()===e.toLowerCase())===t).join(`, `),U=e=>H([e.address1,e.address2,e.village,e.taluka,e.district]),W=e=>H([e.building,U(e)]),G=[{id:`completion`,title:`GEDA Completion Certificate`,docType:`geda_completion_certificate`,fields:[`building`,`address1`,`address2`,`village`,`taluka`,`district`,`geda_reg_no`,`geda_reg_date`,`consumer_no`,`agency`,`capacity_kw`,`solar_meter_make`,`solar_meter_no`,`bi_meter_make`,`bi_meter_no`,`meter_date`,`remarks`],pages:e=>[`
<h1>Completion Certificate of Grid Connected Solar Rooftop System-${F(s(`project_year`))}</h1>
<p>This is to certify that following Grid Connected Solar Rooftop System has been Installed &amp; Commissioned. The details of the system are as under:</p>
${z([[`Name of Government Building`,I(e,`building`)],[`Address 1`,I(e,`address1`)],[`Address 2`,I(e,`address2`)],[`Village`,I(e,`village`)],[`Taluka`,I(e,`taluka`)],[`District`,I(e,`district`)],[`Project Year`,F(s(`project_year`))],[`GEDA Registration No. &amp; Date`,L(e.geda_reg_no,P(e.geda_reg_date))],[`Consumer No.`,I(e,`consumer_no`)],[`Name of the Installer Agency`,I(e,`agency`)],[`Solar PV System Capacity (kW)`,I(e,`capacity_kw`)],[`Solar Meter make &amp; Number`,L(e.solar_meter_make,e.solar_meter_no)],[`Bi-directional Meter make &amp; Number`,L(e.bi_meter_make,e.bi_meter_no)],[`Date of Installation of Bidirectional meter`,I(e,`meter_date`)],[`Remarks if any:`,I(e,`remarks`)]])}
<p>It is to further certify that above work has been successfully completed and found satisfactory as per tender terms and conditions.</p>
${B}`]},{id:`details`,title:`GEDA Details of Solar Rooftop System`,docType:`geda_system_details`,fields:[`building`,`address1`,`address2`,`village`,`taluka`,`district`,`geda_reg_no`,`phone`,`email`,`consumer_no`,`lat_lng`,`module_type`,`module_make`,`module_wp`,`module_count`,`inverter_make`,`inverter_kw`,`inverter_count`,`ac_kw`,`solar_meter_make`,`solar_meter_no`,`bi_meter_make`,`bi_meter_no`,`meter_date`],pages:e=>[`
<h2>Gujarat Energy Development Agency, Gandhinagar</h2>
<h1>Details of Solar Rooftop System (${F(s(`project_year`))})</h1>
${z([[`Name &amp; Address of the Applicant`,F(W(e))],[`GEDA Registration No.`,I(e,`geda_reg_no`)],[`Beneficiary Contact Number`,I(e,`phone`)],[`Beneficiary e-mail ID`,I(e,`email`)],[`Consumer no.`,I(e,`consumer_no`)],[`Latitude and Longitude`,I(e,`lat_lng`)],[`Type of Solar Photovoltaic Modules`,I(e,`module_type`)],[`Make of Solar Photovoltaic Modules`,I(e,`module_make`)],[`Capacity (Wp) of each Photovoltaic Modules`,I(e,`module_wp`)],[`Total Number of Photovoltaic Modules`,I(e,`module_count`)],[`Type &amp; make of Inverters`,I(e,`inverter_make`)],[`Capacity(kW) of each Inverters (Nominal Rated Output Capacity)`,I(e,`inverter_kw`)],[`Total Nos of Inverters`,I(e,`inverter_count`)],[`Total Capacity of Solar Power Project(AC)`,I(e,`ac_kw`)],[`Make of Solar Meter`,I(e,`solar_meter_make`)],[`Solar Meter Serial No.`,I(e,`solar_meter_no`)],[`Make of Bidirectional Meter`,I(e,`bi_meter_make`)],[`Bidirectional Meter Serial No.`,I(e,`bi_meter_no`)],[`Date of Installation of Meters`,I(e,`meter_date`)]])}
${V}`]},{id:`installation`,title:`GEDA Installation Certificate`,docType:`geda_installation_certificate`,fields:[`work_order`,`geda_reg_no`,`geda_reg_date`,`consumer_no`,`capacity_kw`,`building`,`address1`,`address2`,`village`,`taluka`,`district`,`install_date`,`agency`],pages:e=>[`
<h1>Installation Certificate</h1>
<h2>Government Building ${F(s(`project_year`))}</h2>
<table class="grid boxed">
<tr><td class="label">GEDA Work Order No. and Date</td><td>${I(e,`work_order`)}</td></tr>
<tr><td class="label">GEDA Tender Ref No:</td><td>${F(s(`tender_ref`))}</td></tr>
<tr><td class="label">GEDA Registration No. &amp; Date:-</td><td>${L(e.geda_reg_no,P(e.geda_reg_date))}</td></tr>
<tr><td class="label">Consumer No.:-</td><td>${I(e,`consumer_no`)}</td></tr>
<tr><td class="label">Project Description:-</td><td>Supply &amp; Installation of ${R(I(e,`capacity_kw`),15)} kW Grid Connected Solar Rooftop System on Government Building ${F(s(`project_year`))}.</td></tr>
<tr><td class="label">Name of Government Site (Beneficiary):-</td><td>${I(e,`building`)}</td></tr>
<tr><td class="label">Address of Project Site:-</td><td>${F(U(e))}</td></tr>
<tr><td class="label">Date of System Installation:-</td><td>${I(e,`install_date`)}</td></tr>
</table>
<p>We hereby confirm that, we ${R(I(e,`agency`),60)} have installed grid connected Solar PV project on aforementioned government building as above. The Work of installation has been successfully completed. The Photograph of the Installed Solar Rooftop System is enclosed herewith.</p>
${B}`]},{id:`structural`,title:`GEDA Structural Integrity Undertaking`,docType:`geda_structural_undertaking`,fields:[`letter_date`,`agency`,`signer_name`,`signer_designation`,`building`,`address1`,`address2`,`village`,`taluka`,`district`,`geda_reg_no`,`capacity_kw`],pages:e=>{let t=F(W(e));return[`
<p class="right">Date: ${R(I(e,`letter_date`),30)}</p>
<p>To,<br>GUJARAT ENERGY DEVELOPMENT AGENCY<br>Gandhinagar</p>
<p class="subject">Subject: Structural stability, sustainability against wind pressure and safety related aspects of mounting structure deployed in solar rooftops.</p>
<p>Respected Sir/Madam,</p>
<p>${R(I(e,`agency`),60)} (the &ldquo;Company/Firm&rdquo;) is SUCCESSFUL BIDDER of GEDA for implementation of the solar roof tops programme in Government sector by the virtue of being technically qualified for solar roof top Tender floated by GEDA during year ${F(s(`project_year`))} (the &ldquo;Tender&rdquo;). I, the undersigned ${R(I(e,`signer_name`),45)}, ${R(I(e,`signer_designation`),35)}, the Owner of Company/Firm have also agreed to abide by the terms and conditions and the technical specifications of the solar roof top PV system provided in the Tender document.</p>
<p>In accordance with the provision of the Tender, the minimum ground clearance of the bottom most edge of solar panel from roof level has been specified as 300 mm to 1200mm. Further that the structure design shall be such that it withstands the wind speed of 150 km/hr and that the thickness of the structure material shall not less than 2.0 mm in case of GI Rectangular / Square hollow Pipe section and other than above the material thickness should be minimum 2.5 mm as per tender terms and conditions.</p>
<p>I/we hereby declare that the module mounting structure and all its components including but not limited to fixing of the solar panels to the structure, welded joints, fasteners, zinc spray, grouting/fixing of the structure to the roof surface etc. installed by us at all the solar roof systems registered with GEDA under the Tender, have been designed to provide adequate stability to bear the load and to withstand the wind speed of 150 km/hr. Further I/we certify that I/we have ascertained and vetted the design of the structure ourselves and by a Structural Engineer to ensure stability and safeness of each of the installation to sustain the wind pressure throughout the lifespan of the installation.</p>
<p>In this regard, we have also obtained the certificate of the Structural Engineer for the installation at <b>${R(t,80)}, ${R(I(e,`geda_reg_no`),30)} Capacity ${R(I(e,`capacity_kw`),12)} kW</b> regarding the stability of the structure and its strength to sustain a wind speed of 150km/hr. The copy of the certificates of the Structural Engineer is attached herewith.</p>`,`
<p>I/we further undertake and assure you that the structural stability of the module mounting structure including all the components installed by us at above mentioned site is our responsibility throughout the life span of the solar rooftop PV system.</p>
<p>I/We also absolve GEDA of any such responsibility of the safety and the stability of the structure and the solar panels, whatsoever that may arise during the lifespan of the solar roof top PV system.</p>
<p>Thanking you,<br>Yours faithfully,</p>
<p class="gap">Signature<br>Name: ${I(e,`signer_name`)}<br>Designation: ${I(e,`signer_designation`)}<br>Stamp of the Solar Installer Agency/Company/Firm</p>
<p><i><b>Encl: Certificates of the Structural Engineer</b></i></p>`]}},{id:`selfcert`,title:`GEDA Self Certification`,docType:`geda_self_certificate`,fields:`building.address1.address2.village.taluka.district.consumer_no.geda_reg_no.geda_reg_date.module_make.module_wp.module_count.capacity_kw.module_voltage.inverter_make.inverter_kw.inverter_count.ac_kw.inverter_voltage.inverter_serial.panel_serials.earth_tester_no.megger_no.earth_pits.insulation.phase_phase.phase_earth.install_date.agency`.split(`.`),pages:e=>{let t=F(U(e)),n=String(e.earth_pits||``).split(/[,;\s]+/).map(f).filter(Boolean),r=e=>R(F(n[e]),12),i=String(e.panel_serials||``).split(/[\n,;]+/).map(f).filter(Boolean),a=`<div class="sign two plain-sign"><div>Signature of Electrical Supervisor-<br>Name of Electrical Supervisor</div><div>Signature of Licensed Electrical Contractor-<br>Electrical Contractor License No.-</div></div>`;return[`
<h1>Self-Certification for Solar Roof top Installations up to 10KW</h1>
<p class="indent">This is to certify that the installation of Solar roof top power plant along with its associated equipment of capacity <b>(${R(I(e,`module_count`),8)}) X (${R(I(e,`module_wp`),10)} Wp) = ${R(I(e,`capacity_kw`),10)} KWp AT ${R(t,50)}</b> has been carried out by us/me and the details of the Installation as well as the test results are as under:</p>
<p class="section">1. Details of Consumer :</p>
<table class="grid boxed consumer">
<tr><td class="label">Name: ${I(e,`building`)}</td><td>Address: ${t}</td></tr>
<tr><td class="label">Electricity Connection no. ${I(e,`consumer_no`)}</td><td></td></tr>
<tr><td class="label">registration no. ${I(e,`geda_reg_no`)}<br><span class="normal">Date: ${I(e,`geda_reg_date`)}</span></td><td></td></tr>
</table>
<p class="section">2. Details of Solar PV cells and Invertor</p>
<table class="grid boxed compact">
<tr><th class="no">No.</th><th>Particular</th><th>Modules</th><th>Inverter</th></tr>
<tr><td class="no">1.</td><td class="label">Make</td><td>${I(e,`module_make`)}</td><td>${I(e,`inverter_make`)}</td></tr>
<tr><td class="no">2.</td><td class="label">Capacity</td><td>${e.module_wp?`${I(e,`module_wp`)}Wp`:``}</td><td>${e.inverter_kw?`${I(e,`inverter_kw`)}KW`:``}</td></tr>
<tr><td class="no">3.</td><td class="label">No. of Modules/Invertor</td><td>${I(e,`module_count`)}</td><td>${I(e,`inverter_count`)}</td></tr>
<tr><td class="no">4.</td><td class="label">Total Capacity</td><td>${e.capacity_kw?`${I(e,`capacity_kw`)}KWp`:``}</td><td>${I(e,`ac_kw`)}</td></tr>
<tr><td class="no">5.</td><td class="label">Voltage</td><td>${I(e,`module_voltage`)}</td><td>${I(e,`inverter_voltage`)}</td></tr>
<tr><td class="no">6.</td><td class="label">Sr No</td><td>Attached Separate Sheet</td><td class="serial">${I(e,`inverter_serial`)}</td></tr>
</table>
<p class="section">3. Test Results :</p>
<table class="grid boxed compact tests">
<tr><th>Earthing</th><th>Insulation resistance</th></tr>
<tr><td>Earth Tester Sr no.- ${I(e,`earth_tester_no`)}</td><td>Meggar Sr no and voltage: ${I(e,`megger_no`)}</td></tr>
<tr><td>Earth Resistance values for all Earth Pits-<br>1. ${r(0)} &nbsp; 3. ${r(2)}<br>2. ${r(1)} &nbsp; 4. ${r(3)}</td>
<td>Insulation Resistance : ${I(e,`insulation`)}<br>Phase to Phase : ${I(e,`phase_phase`)}<br>Phase to Earth : ${I(e,`phase_earth`)}</td></tr>
</table>
<p>The work of aforesaid installation has been completed by us on <b>${R(I(e,`install_date`),25)}</b> and it is to hereby declare that</p>
<ol class="alpha">
<li>All PV modules and its supporting structures have enough mechanical strength and it conforms to the relevant codes/guidelines prescribed in this behalf.</li>
<li>All cables/wires, protective switchgears as well as Earthlings are of adequate ratings/size and they conforms to the requirements of Central Electricity Authority (Measures relating to safety and electrical supply), Regulations 2010 as well as the relevant codes/guidelines prescribed in this behalf.</li>
<li>The work of aforesaid Installation has been carried out in conformance with the requirements of Central Electricity Authority (Measures relating to safety and electrical supply), Regulations 2010 and the relevant codes/guidelines prescribed in this behalf. The installation is tested by us and is found safe to be energized.</li>
</ol>
${a}`,`
<h2>${I(e,`agency`)}</h2>
<table class="grid boxed compact">
<tr><td class="label">Customer Name:</td><td>${I(e,`building`)}</td></tr>
<tr><td class="label">Address:</td><td>${t}</td></tr>
<tr><td class="label">System Capacity:</td><td>${e.capacity_kw?`${I(e,`capacity_kw`)} kWp`:``}</td></tr>
<tr><td class="label">Inverter Make</td><td>${I(e,`inverter_make`)}</td></tr>
<tr><td class="label">Inverter Sr. No.</td><td class="serial">${I(e,`inverter_serial`)}</td></tr>
</table>
<table class="grid boxed compact serials">
<tr><th class="no">Sr. No.</th><th>Panel Serial No.</th></tr>
${(i.length?i:[``,``,``,``]).map((e,t)=>`<tr><td class="no">${t+1}</td><td class="serial">${F(e)}</td></tr>`).join(``)}
</table>
${a}`]}},{id:`agreement`,title:`GEB Inter Connection Agreement`,docType:`geb_interconnection_agreement`,noHeader:!0,fields:[`agreement_place`,`agreement_date`,`building`,`consumer_no`,`address1`,`address2`,`village`,`taluka`,`district`,`geda_reg_no`,`geda_reg_date`,`capacity_kw`,`grid_voltage`],pages:e=>{let t=/^(\d{4})-(\d{2})-(\d{2})/.exec(f(e.agreement_date)),n=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],r=t?String(Number(t[3])):``,i=t&&n[Number(t[2])-1]||``,a=t?t[1]:``,o=I(e,`building`),s=F(U(e)),c=I(e,`capacity_kw`);return[`
<p class="center"><b><u>(On Stamp Paper of Rs.300/-)</u></b></p>
<p class="center"><b><u>Inter connection Agreement (Provisional) between Distribution Licensees and solar PV project owner</u></b></p>
<h2>Inter Connection agreement for Captive use<br>[for other than Residential consumer]</h2>
<p>This provisional Agreement is made and entered into at (location) ${R(I(e,`agreement_place`),30)} on this (date) ${R(F(r),10)} day of (month) ${R(F(i),22)} (year) ${R(F(a),14)} between the</p>
<p>Consumer, by the name of ${R(o,100)}<br>Consumer, Number ${R(I(e,`consumer_no`),40)} having premises ${R(s,60)} hereinafter referred to as &ldquo;Consumer&rdquo; which expression shall include its permitted assigns and successors) as first part.</p>
<p class="center"><b>AND</b></p>
<p><b><u>Uttar Gujarat Vij Company Limited</u></b>, a Company registered under the Companies Act 1956/2013 and functioning as the &rdquo;Distribution Company&rdquo; or &ldquo;DISCOM&rdquo; under the Electricity Act 2003 having its Head Office at, <b><u>UGVCL Regd. &amp; Corporate Office, Visnagar Road, Mehsana -384001</u></b> (hereinafter referred to as &ldquo;UGVCL&rdquo; or &ldquo;Distribution Licensee&rdquo; or &ldquo;DISCOM&rdquo; which expression shall include its permitted assigns and successors) a Party of the Second Part.</p>
<p class="center"><b>AND WHEREAS</b></p>
<p>The solar project of ${R(o,90)} has been registered by the Gujarat Energy Development Agency (i.e. GEDA) vide letter No. <b>${R(I(e,`geda_reg_no`),40)}</b> Date: <b>${R(I(e,`geda_reg_date`),25)}</b> to set up Photovoltaic (PV) based Solar Power Generating Plant (SPG) of <b>${R(c?`${c} kW`:``,18)}</b> (DC) capacity at his/her/its premises in legal possession including any rooftop or terrace at ${R(s,90)} Connected with <b>UGVCL</b>&rsquo;s grid at ${R(I(e,`grid_voltage`),25)} Voltage level for his/her/its own use within the same premises and commissioned during the operative period of under Gujarat Solar Power Policy &ndash; 2021 under the option*:</p>
<p class="options">Option 1: MSME (Manufacturing) Enterprise.<br>Or<br>Option 2: Other than MSME (Manufacturing) Enterprise.<br>Or<br>Option 3: Solar Project set up for RPO Compliance [applicable only for Obligated Entity]</p>
<p class="small">[Note: The eligible MSME (Manufacturing) Enterprise desiring to avail benefits of the Policy, may opt for the Option1 upon submission of documentary proof]<br>* [Not applicable Options are to be strike out]</p>
<p>Consumer No. ${R(I(e,`consumer_no`),40)}</p>`,`
<p class="center"><b>AND WHEREAS</b></p>
<p>Government of Gujarat has declared Gujarat Solar Power Policy 2021 on 29.12.2020 operative for the control period from date of its notification (29.12.2020) to 31st December 2025. The Solar Power Systems installed and commissioned during the operative period shall become eligible for the benefits and incentives declared under the Policy, for the period of 25 years from the date of commissioning or for the life span of the Solar Power System, whichever is earlier.</p>
<p>The incorporation of provisions of Solar Power Policy &ndash; 2021 in the Gujarat Electricity Regulatory Commission (Net Metering Rooftop Solar PV Grid Interactive Systems) Regulations, 2016, is the subject matter of pending petition filed by GUVNL before GERC.</p>
<p class="center"><b>AND WHEREAS</b></p>
<p>In order to facilitate commissioning of the solar projects pursuant to notification of New Solar Power Policy - 2021 effective from 29.12.2020, UGVCL has agreed to sign this agreement with Consumer in terms of provisions of Solar Power Policy-2021 on provisional basis as an interim arrangement subject to change as per further directive / decision of GERC.</p>
<p class="center"><b>AND WHEREAS</b></p>
<p>The Distribution Licensee agrees to provide grid connectivity to the Consumer and injection of the electricity generated from his Solar PV System of capacity <b>${R(c?`${c}KW`:``,15)}</b> (DC) into the power system of Distribution Licensee as per conditions of this agreement and in compliance with the applicable Policy / rules/ Regulations/ Codes (as amended from time to time) by the Consumer which includes-</p>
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
<tr><td>1. ${R(``,55)}<br>(${R(``,52)})</td><td>1. ${R(``,55)}<br>(${R(``,52)})</td></tr>
<tr><td>2. ${R(``,55)}<br>(${R(``,52)})</td><td>2. ${R(``,55)}<br>(${R(``,52)})</td></tr>
</table>`]}},{id:`sitephotos`,title:`GEDA Site Installation Images`,docType:`geda_site_photos`,noHeader:!0,photos:d,fields:[`capacity_kw`,`agency`,`consumer_no`,`building`,`address1`,`address2`,`village`,`taluka`,`district`,`geda_reg_no`],pages:(e,{photos:t={},logos:n={}}={})=>{let r=(e,n)=>{let r=t[e.docType];return r?`<div class="photo ${n}" data-photo="${F(e.docType)}" style="background-image:url('${F(r).replace(/&#39;/g,`%27`)}')"></div>`:`<div class="photo ${n}"><span>${F(e.name)}</span></div>`},i=(e,t,n)=>e?`<img class="${n}" src="${F(e)}" alt="${F(t)}">`:`<b>${F(t)}</b>`,a=e.agency===s(`agency`)?`${I(e,`agency`)}, ${F(s(`agency_address`))}`:I(e,`agency`),o=(e,t)=>`<td class="side"><b>${e}</b><br>${t}</td>`;return[`
<div class="logos">${i(n.geda,`GEDA`,`geda-logo`)}${i(n.agency,`WATERSUN`,`agency-logo`)}</div>
<p class="photo-title">SITE INSTALLATION IMAGES FOR SOLAR ROOFTOP<br>SYSTEM ON GOVT. BUILDING</p>
<table class="photohead">
<tr class="r1"><td class="label">Project</td><td>Supply &amp; Installation of Grid Connected Solar PV Project on Government Building ${F(s(`project_year`))}</td>${o(`System Capacity`,e.capacity_kw?`${I(e,`capacity_kw`)} kW`:``)}</tr>
<tr><td class="label">Name &amp; Address<br>of Installer</td><td>${a}</td>${o(`Consumer No.`,I(e,`consumer_no`))}</tr>
<tr><td class="label">Name &amp; Address<br>of Project Site</td><td>${I(e,`building`)}<br>${F(U(e))}</td>${o(`GEDA Reg. No.`,I(e,`geda_reg_no`))}</tr>
</table>
<p class="photo-heading">INSTALLATION PHOTOGRAPHS</p>
<div class="photos">${d.map(e=>`<div class="cell ${e.place}"><b>${F(e.label)}</b>${r(e,`shot`)}</div>`).join(``)}</div>
<table class="photo-sign"><tr>
<td>_____________________________<br>Installer / Supplier<br>Name, Designation &amp; Signature with Seal</td>
<td>_____________________________<br>Beneficiary<br>Name &amp; Signature with Designation</td>
</tr></table>`]}},{id:`undertaking`,title:`GEDA Undertaking (RE Policy-2023)`,docType:`geda_re_undertaking`,fields:[`signer_name`,`signer_designation`,`consumer_no`,`sanctioned_load`,`agreement_date`,`agreement_place`],pages:e=>{let t=/^(\d{4})-(\d{2})-(\d{2})/.exec(f(e.agreement_date)),n=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],r=t?String(Number(t[3])):``,i=t&&n[Number(t[2])-1]||``,a=t?t[1]:``,o=`<u>&nbsp;${r?F(r):`&nbsp;`.repeat(6)}&nbsp;</u> day of <u>&nbsp;${i?F(i):`&nbsp;`.repeat(16)}&nbsp;</u> ${a?F(a):`&nbsp;`.repeat(8)}`,s=R(I(e,`signer_name`),60);return[`
<div class="undertaking">
<h1 class="plain-title">UNDERTAKING</h1>
<div class="stamp-space"></div>
<p class="to"><b>To,<br>The Director,<br>Gujarat Energy Development Agency<br>4th Floor, Udyog Bhavan, Block No 11-12, Sector 11,<br>Gandhinagar, Gujarat - 382010.</b></p>
<p class="sub"><b>Sub : Undertaking for opting into the Gujarat Renewable Energy Policy-2023 and to be bound by all provisions decided by the Gujarat Electricity Regulatory Commission (GERC).</b></p>
<p class="body">I/We, <b>${s}</b>, hereby undertake to comply with all the provisions of the Gujarat Renewable Energy Policy-2023 and the GERC regulations issued from time to time. We understand that we are bound by all the provisions that are decided by the GERC.</p>
<p class="body">We understand that the GERC has not yet issued regulations regarding the applicability of Open Access charges and losses, Energy Accounting, Banked Energy, Banking Charges, Peak Charges, and other charges under the Gujarat Renewable Energy Policy-2023. However, we agree to be bound by whatever regulations the GERC issues in the future.</p>
<p class="body">We further undertake that we are bound by all the provisions, rules, and regulations that may be decided by the Gujarat Electricity Regulatory Commission (GERC), even if those provisions, rules, and regulations impact the payback or return on investment of the project.</p>
<div class="facts">
<p><b>Consumer No :-</b> ${R(I(e,`consumer_no`),45)}</p>
<p><b>Sanctioned Load / Contract Demand (in kW):</b> ${R(I(e,`sanctioned_load`),20)}</p>
<p><b>Name:-</b> <b>${s}</b></p>
<p><b>Designation:-${R(I(e,`signer_designation`),45)}</b></p>
<p><b>Dated this ${o}</b></p>
<p><b>Solemnly affirmed at ${R(I(e,`agreement_place`),35)} (this ${o})</b></p>
<p><b>BEFORE ME (NOTARY)</b></p>
<p><b>Date: ${t?`${F(r.padStart(2,`0`))}-${F(i)}-${F(a)}`:R(``,35)}</b></p>
</div>
</div>`]}}],K=`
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
.logos .agency-logo { width: 65mm; }
.logos .geda-logo { width: 25mm; }
.photo-title { text-align: center; font-weight: bold; font-size: 12pt; margin: 0 0 3mm; }
.photohead { margin: 0 0 3mm; table-layout: fixed; }
.photohead td { border: 1px solid #000; font-size: 7.5pt; line-height: 1.3; padding: 3pt 5pt; vertical-align: middle; height: 18mm; }
.photohead .r1 td { height: 15mm; }
.photohead .label, .photohead .side { background: #f1f1f1; }
.photohead .label { width: 19%; font-weight: bold; }
.photohead .side { width: 22%; }
.photo-heading { text-align: center; font-weight: bold; font-size: 9pt; margin: 0 0 2mm; }
/* As the client's file (2026-12-20): 3 photos stacked in a wide left column (59%), the inverter serial
   photo tall and narrow on the right (41%) across all three rows; row heights 26 : 35 : 30 as in the file. 137mm so the page fits A4 with the logos, unshrunk. */
.photos { display: grid; grid-template-columns: 59fr 41fr; grid-template-rows: 26fr 35fr 30fr; height: 137mm; border: 1px solid #000; }
.photos .cell { display: flex; flex-direction: column; min-width: 0; min-height: 0; border: 1px solid #000; margin: -0.5px; }
.photos .cell b { font-size: 8pt; padding: 1.5mm 2mm 1mm; }
.photos .p1 { grid-column: 1; grid-row: 1; }
.photos .p2 { grid-column: 1; grid-row: 2; }
.photos .p3 { grid-column: 1; grid-row: 3; }
.photos .p4 { grid-column: 2; grid-row: 1 / span 3; }
/* The photo fills its box (cover: the extra edge is cut, centred), Mahvish 2026-12-20: no white gaps. */
.photo { flex: 1; overflow: hidden; background: #fff no-repeat center / cover; display: flex; align-items: center; justify-content: center; min-width: 0; min-height: 0; margin: 0 1mm 1mm; }
.photo span { font-size: 9pt; color: #777; padding: 4mm; text-align: center; }
.photo-sign { margin-top: 9mm; }
.photo-sign td { width: 50%; text-align: center; font-size: 7.5pt; line-height: 1.5; }
`,q=`
@media screen {
  body { background: #f5f5f4; padding: 16px 0; }
  .page { width: 210mm; min-height: 297mm; margin: 0 auto 16px; padding: 10mm 18mm 16mm; background: #fff; box-shadow: 0 1px 6px rgba(0,0,0,.12); }
}`,J=`
body { margin: 0; background: #fff; }
.page { width: 210mm; height: 297mm; padding: 10mm 18mm 16mm; overflow: hidden; background: #fff; }`,Y=(e,t,n=`GEDA papers`,{screen:r=!1,capture:i=!1,header:a=``,photos:o={},logos:s={}}={})=>{let c=a?`<img class="letterhead" src="${F(a)}" alt="">`:``,l=G.filter(t=>e.includes(t.id)).flatMap(e=>e.pages(t,{photos:o,logos:s}).map(t=>`<div class="${e.id}">${e.noHeader?``:c}${t}</div>`)),u=r?`<script>function fit(){var p=document.querySelector(".page");if(!p)return;document.body.style.zoom=1;var z=Math.min(1,(window.innerWidth-24)/p.offsetWidth);document.body.style.zoom=z;}addEventListener("load",fit);addEventListener("resize",fit);<\/script>`:``;return`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${F(n)}</title><style>${K}${r?q:``}${i?J:``}</style></head><body>${l.map(e=>`<div class="page"><div class="fit">${e}</div></div>`).join(``)}${u}</body></html>`},X=(e,t)=>[t,e.building||`Customer`,e.consumer_no].map(f).filter(Boolean).join(`_`).replace(/[^a-zA-Z0-9_-]+/g,`_`),Z=e=>G.find(t=>t.id===e),Q={completion:[`project_year`],details:[`project_year`],installation:[`project_year`,`tender_ref`],structural:[`project_year`],selfcert:[],agreement:[],sitephotos:[`project_year`,`agency`,`agency_address`],undertaking:[]},$=(e,t={},n=null)=>{let r=A(t,n);return(Z(e)?.fields||[]).filter(e=>N(r[e])).map(e=>g[e])},ee=(e,t={},n=null)=>{let r=j(t,n);return $(e,t,n).filter(e=>N(r[e.key])).length};Object.fromEntries(G.map(e=>[e.docType,e.title]));export{M as _,Q as a,a as b,E as c,j as d,ee as f,w as g,D as h,G as i,C as l,Y as m,h as n,d as o,X as p,l as r,y as s,b as t,$ as u,e as v,r as y};