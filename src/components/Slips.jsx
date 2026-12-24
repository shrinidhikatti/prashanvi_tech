// The paper each floor produces. Values are illustrative.
const Row = ({ k, v, strong }) => <div className={`slip-row${strong ? ' strong' : ''}`}><span>{k}</span><span>{v}</span></div>;

const slips = {
  heat: <>
    <p className="slip-title">Heat card</p><p className="slip-big">H-2417</p>
    <Row k="Grade" v="SG 500/7" /><Row k="Work order" v="WO-0386" /><Row k="Moulds" v="24" /><Row k="Poured" v="06:30" />
    <hr /><Row k="Quality check" v="Waiting" strong />
  </>,
  bill: <>
    <p className="slip-title">Tax invoice</p>
    <Row k="Toor dal, 1 kg" v="165.00" /><Row k="Sunflower oil, 1 L" v="140.00" /><Row k="Atta, 5 kg" v="220.00" />
    <hr /><Row k="Taxable value" v="500.00" /><Row k="CGST 2.5%" v="12.50" /><Row k="SGST 2.5%" v="12.50" />
    <hr /><Row k="Total" v="₹525.00" strong /><p className="slip-note">Saved offline. Will sync.</p>
  </>,
  vastu: <>
    <p className="slip-title">Direction-wise area</p><p className="slip-big">30×40 ft</p>
    <Row k="North-east" v="86.4 (7.2%)" /><Row k="South-east" v="81.6 (6.8%)" /><Row k="South-west" v="84.0 (7.0%)" /><Row k="North-west" v="79.2 (6.6%)" />
    <hr /><Row k="Main entrance" v="North, N4" strong />
  </>,
  token: <>
    <p className="slip-title">Your token</p><p className="slip-big">14</p>
    <Row k="Now serving" v="11" /><Row k="Service" v="Haircut, beard" /><Row k="Stylist" v="First free" />
    <hr /><Row k="Points on this visit" v="+20" strong />
  </>,
  booking: <>
    <p className="slip-title">Hall booking</p><p className="slip-big">13 Feb</p>
    <Row k="Occasion" v="Reception" /><Row k="Guests" v="400" /><Row k="Slot" v="Evening" />
    <hr /><Row k="Status" v="Confirmed" strong />
  </>,
  kot: <>
    <p className="slip-title">Kitchen order</p><p className="slip-big">Table 7</p>
    <Row k="Paneer tikka" v="2" /><Row k="Dal makhani" v="1" /><Row k="Butter naan" v="4" /><p className="slip-note">No onion in the dal</p>
    <hr /><Row k="Sent from table" v="20:30" strong />
  </>,
};

export function Slip({ type }) {
  return <div className="slip-slot" aria-hidden="true"><div className="slip">{slips[type]}<p className="slip-sample">Sample</p></div></div>;
}
