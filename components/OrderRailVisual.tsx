export default function OrderRailVisual() {
  return (
    <div className="orderrail-visual" role="img" aria-label="Diagram: a WhatsApp order line matches two pack sizes and waits for a clerk before export to the ERP">
      <div className="orderrail-message">
        <small>WHATSAPP · 07:42</small>
        <p>&ldquo;3x salmon fillets 1kg and 2 cases olive oil&rdquo;</p>
      </div>
      <ol className="orderrail-lines">
        <li><span>SALMON FILLET 1 KG</span><em>× 3</em><b className="is-matched">MATCHED</b></li>
        <li className="is-held">
          <span>OLIVE OIL · CASE</span><em>× 2</em><b>CLERK CONFIRMS</b>
          <i>5 L TINS &nbsp;or&nbsp; 20 L DRUMS?</i>
        </li>
      </ol>
      <div className="orderrail-export"><span>SAGE 200</span><span>SYSPRO</span><span>CSV</span><small>EXPORTED ONCE, AFTER APPROVAL</small></div>
    </div>
  );
}
