import "./ConceptPreview.css";

// Original interface designs, drawn in SVG so they follow the site theme and stay sharp.
// They use sample data and are always labelled as concept designs on the page.
const Text = ({ x, y, kind = "", end = false, children }) => (
  <text className={`p-text ${kind}`} x={x} y={y} textAnchor={end ? "end" : undefined}>{children}</text>
);
const Card = ({ x, y, w, h, title, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect className="p-card" width={w} height={h} rx="5" />
    {title && <Text x={10} y={17} kind="p-strong">{title}</Text>}
    {children}
  </g>
);
const Pill = ({ x, y, w, kind = "", children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect className={`p-pill ${kind}`} width={w} height="13" rx="6.5" />
    <text className={`p-pill-text ${kind}`} x={w / 2} y="9.3" textAnchor="middle">{children}</text>
  </g>
);
const Donut = ({ x, y, r, parts }) => {
  let start = 0;
  return parts.map(({ value, kind }) => {
    const offset = -start;
    start += value;
    return <circle key={kind} className={`p-ring ${kind}`} cx={x} cy={y} r={r} pathLength="100" strokeDasharray={`${value} ${100 - value}`} strokeDashoffset={offset} />;
  });
};
const Legend = ({ x, y, items }) => items.map(([kind, label], i) => (
  <g key={label} transform={`translate(${x} ${y + i * 16})`}><circle className={kind} cx="4" cy="-3" r="4" /><Text x={13} y={0}>{label}</Text></g>
));

const Shell = ({ app, tabs, label, children }) => (
  <svg className="preview" viewBox="0 0 480 300" role="img" aria-label={label}>
    <rect className="p-page" width="480" height="300" />
    <rect className="p-bar" width="480" height="46" />
    <path className="p-track" d="M12 8h9l6 7-6 7h-9l6-7z" />
    <Text x={34} y={19} kind="p-title">{app}</Text>
    <rect className="p-field" x="180" y="7" width="150" height="16" rx="8" />
    <Text x={190} y={18}>Search</Text>
    <circle className="p-soft" cx="462" cy="15" r="8" />
    {tabs.map((tab, i) => (
      <g key={tab} transform={`translate(${14 + i * 78} 0)`}>
        <Text x={0} y={38} kind={i === 0 ? "p-on" : ""}>{tab}</Text>
        {i === 0 && <rect className="p-track" y="44" width="42" height="2" />}
      </g>
    ))}
    {children}
  </svg>
);

const EstateFlow = (props) => (
  <Shell {...props}>
    <Card x={10} y={56} w={104} h={234} title="Filters">
      {["Price range", "Bedrooms", "Bathrooms"].map((name, i) => (
        <g key={name} transform={`translate(10 ${38 + i * 38})`}>
          <Text x={0} y={0}>{name}</Text>
          <rect className="p-line" y="10" width="84" height="3" rx="1.5" />
          <rect className="p-track" x={i * 8} y="10" width={58 - i * 12} height="3" rx="1.5" />
          <circle className="p-track" cx={i * 8} cy="11.5" r="4" /><circle className="p-track" cx={58 - i * 4} cy="11.5" r="4" />
        </g>
      ))}
      <Text x={10} y={156}>Status</Text>
      <Pill x={10} y={163} w={42}>For sale</Pill><Pill x={56} y={163} w={34} kind="p-plain">Let</Pill>
      <rect className="p-button" x="10" y="202" width="84" height="20" rx="4" /><text className="p-button-text" x="52" y="215" textAnchor="middle">Show results</text>
    </Card>
    <g transform="translate(122 56)">
      <rect className="p-map" width="212" height="234" rx="5" />
      <path className="p-water" d="M0 150c40-24 70 14 110-8s60-52 102-38v60c-40-10-62 22-100 40S30 196 0 206z" />
      <path className="p-road" d="M0 60l70 18 142-46M52 0l22 78-26 156M150 0l-14 60 34 60-10 114M0 118l74-14 138 24" />
      {[[40, 46], [92, 60], [70, 104], [128, 88], [176, 52], [186, 118], [36, 216], [120, 214]].map(([x, y], i) => (
        <path key={i} className={i === 3 ? "p-accent" : "p-track"} d={`M${x} ${y}c-8-9-8-18 0-19s8 10 0 19z`} />
      ))}
    </g>
    <Card x={342} y={56} w={128} h={112} title="Selected listing">
      <rect className="p-soft" x="10" y="25" width="108" height="38" rx="3" /><path className="p-track" d="M50 57V43l14-10 14 10v14z" />
      <Text x={10} y={78} kind="p-strong">Garden House</Text><Text x={10} y={90}>3 bed, 2 bath</Text><Pill x={10} y={95} w={56} kind="p-hot">Visit booked</Pill>
    </Card>
    <Card x={342} y={176} w={128} h={114} title="Next site visits">
      {[["Lake View", "10:00"], ["Hill Court", "12:30"], ["Park Row", "15:00"], ["Mill Loft", "16:15"]].map(([name, time], i) => <g key={name}><Text x={10} y={38 + i * 20}>{name}</Text><Text x={118} y={38 + i * 20} kind="p-on" end>{time}</Text></g>)}
    </Card>
  </Shell>
);

const CareConnect = (props) => (
  <Shell {...props}>
    <Card x={10} y={56} w={296} h={116} title="Appointments to confirm">
      {["Time", "Reason", "Doctor", "Status"].map((name, i) => <Text key={name} x={[10, 58, 152, 230][i]} y={34}>{name}</Text>)}
      {[["09:00", "Annual check-up", "Cardiology", "New"], ["09:45", "Follow-up", "Orthopedics", "Confirmed"], ["10:30", "Lab review", "General", "New"], ["11:15", "Consultation", "Dermatology", "Confirmed"]].map(([time, reason, doctor, state], i) => (
        <g key={time} transform={`translate(0 ${40 + i * 18})`}><path className="p-rule" d="M10 0h276" /><Text x={10} y={13} kind="p-on">{time}</Text><Text x={58} y={13} kind="p-dark">{reason}</Text><Text x={152} y={13} kind="p-dark">{doctor}</Text><Pill x={230} y={3} w={52} kind={state === "New" ? "p-hot" : ""}>{state}</Pill></g>
      ))}
    </Card>
    <Card x={314} y={56} w={156} h={116} title="Appointment types">
      <Donut x={48} y={68} r={26} parts={[{ value: 48, kind: "p-ring-a" }, { value: 32, kind: "p-ring-b" }, { value: 20, kind: "p-ring-c" }]} />
      <Legend x={90} y={56} items={[["p-track", "Follow-up"], ["p-teal", "New"], ["p-accent", "Urgent"]]} />
    </Card>
    <Card x={10} y={180} w={228} h={110} title="Open cases by service">
      {[["Clinic", 90, 40], ["Labs", 64, 22], ["Imaging", 48, 30], ["Home care", 34, 12]].map(([name, a, b], i) => <g key={name} transform={`translate(10 ${29 + i * 19})`}><Text x={0} y={9}>{name}</Text><rect className="p-track" x="54" width={a} height="11" /><rect className="p-teal" x={54 + a} width={b} height="11" /></g>)}
    </Card>
    <Card x={246} y={180} w={224} h={110} title="Doctor availability">
      {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, d) => <g key={day} transform={`translate(${12 + d * 41} 0)`}><Text x={8} y={33}>{day}</Text>{[0, 1, 2, 3].map((slot) => <rect key={slot} className={(d * 2 + slot) % 5 === 0 ? "p-accent" : (d + slot) % 3 ? "p-soft" : "p-track"} y={39 + slot * 16} width="36" height="12" rx="3" />)}</g>)}
    </Card>
  </Shell>
);

const ClientSphere = (props) => (
  <Shell {...props}>
    {[["Open leads", "24"], ["Opportunities", "11"], ["Quotes sent", "8"], ["Won this month", "5"]].map(([name, value], i) => (
      <Card key={name} x={10 + i * 116.5} y={56} w={110.5} h={48}><Text x={10} y={17}>{name}</Text><Text x={10} y={39} kind="p-number">{value}</Text></Card>
    ))}
    <Card x={10} y={112} w={150} h={178} title="Leads by source">
      <Donut x={75} y={70} r={30} parts={[{ value: 45, kind: "p-ring-a" }, { value: 35, kind: "p-ring-b" }, { value: 20, kind: "p-ring-c" }]} />
      <Legend x={36} y={130} items={[["p-track", "Website"], ["p-teal", "Referral"], ["p-accent", "Events"]]} />
    </Card>
    <Card x={168} y={112} w={302} h={92} title="Opportunities">
      {[["Renewal", "Negotiate", 76], ["New business", "Propose", 52], ["Add-on services", "Qualify", 28]].map(([name, stage, w], i) => (
        <g key={name} transform={`translate(0 ${26 + i * 21})`}><path className="p-rule" d="M10 0h282" /><Text x={10} y={14} kind="p-on">{name}</Text><Pill x={104} y={4} w={54} kind={i === 0 ? "p-hot" : ""}>{stage}</Pill><rect className="p-line" x="180" y="9" width="110" height="4" rx="2" /><rect className="p-track" x="180" y="9" width={w} height="4" rx="2" /></g>
      ))}
    </Card>
    <Card x={168} y={212} w={302} h={78} title="Pipeline by month">
      {[14, 22, 18, 30, 26, 38, 34, 44].map((h, i) => <rect key={i} className={i === 7 ? "p-accent" : "p-track"} x={14 + i * 35} y={70 - h} width="24" height={h} rx="2" />)}
    </Card>
  </Shell>
);

const designs = { EstateFlow, "CareConnect 360": CareConnect, ClientSphere };

const ConceptPreview = ({ title, tabs }) => {
  const Design = designs[title];
  return Design ? <Design app={title} tabs={tabs} label={`Concept design of the ${title} interface, with sample data`} /> : null;
};

const jobs = [
  ["HVAC", "2 on shift", [[8, 2, "Tune-up"], [10.5, 1.8, "Filter change"], [14, 2.6, "AC install"]]],
  ["Plumbing", "1 on shift", [[8.5, 1.7, "Drain repair"], [11, 2.4, "Leak check"], [15, 1.8, "Valve swap"]]],
  ["Electrical", "2 on shift", [[8, 2.8, "Panel upgrade"], [12, 1.8, "Lighting"], [14.5, 2.3, "Safety test"]]],
];
const hourX = (hour) => 116 + (hour - 8) * 60;

export const DispatchPreview = () => (
  <svg className="preview preview--dispatch" viewBox="0 0 960 270" role="img" aria-label="Concept design of the FieldOps 360 dispatch board, with sample data">
    <rect className="p-page" width="960" height="270" />
    <Text x={16} y={27} kind="p-title">Dispatch board</Text>
    <Pill x={122} y={16} w={44} kind="p-hot">Today</Pill>
    <g transform="translate(16 42)">
      <rect className="p-card" width="670" height="214" rx="5" />
      {Array.from({ length: 9 }, (_, i) => <g key={i}><Text x={hourX(8 + i)} y={18}>{`${8 + i}:00`}</Text><path className="p-rule" d={`M${hourX(8 + i)} 28v186`} /></g>)}
      {jobs.map(([team, shift, list], row) => (
        <g key={team} transform={`translate(0 ${28 + row * 62})`}>
          <path className="p-rule" d="M0 0h670" />
          <circle className={["p-track", "p-teal", "p-accent"][row]} cx="20" cy="31" r="7" />
          <Text x={34} y={29} kind="p-strong">{team}</Text><Text x={34} y={42}>{shift}</Text>
          {list.map(([start, length, name]) => (
            <g key={name} transform={`translate(${hourX(start) + 2} 9)`}>
              <rect className="p-soft" width={length * 60 - 6} height="44" rx="5" /><rect className={["p-track", "p-teal", "p-accent"][row]} width="4" height="44" rx="2" />
              <Text x={12} y={18} kind="p-strong">{name}</Text><Text x={12} y={33}>{`${Math.floor(start)}:${start % 1 ? "30" : "00"}`}</Text>
            </g>
          ))}
        </g>
      ))}
    </g>
    <g transform="translate(698 42)">
      <rect className="p-map" width="246" height="214" rx="5" />
      <path className="p-water" d="M0 0h84c-6 40-52 34-84 66z" />
      <path className="p-road" d="M0 120l90-30 156 24M70 0l20 90-30 124M170 0l-8 100 30 114M0 180l246-20" />
      <path className="p-route" d="M36 170l54-80 72 10 40-54" />
      {[[36, 170], [90, 90], [162, 100], [202, 46]].map(([x, y], i) => <g key={x}><circle className={i === 1 ? "p-accent" : "p-track"} cx={x} cy={y} r="11" /><text className={i === 1 ? "p-button-text p-pin" : "p-pin-text p-pin"} x={x} y={y + 4} textAnchor="middle">{i + 1}</text></g>)}
    </g>
  </svg>
);

export default ConceptPreview;
