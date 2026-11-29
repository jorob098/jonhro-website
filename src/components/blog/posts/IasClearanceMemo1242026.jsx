import { Link } from 'react-router-dom';
import PostFaq from '../PostFaq';

// Written from the signed text of OCOM Memorandum No. 124-2026 (25 November 2026),
// plus the BOC's press statement as reported on November 26, 2026.
// Update when the memo is posted on customs.gov.ph (add the link to Sources and set
// `updated` in posts.js), or if the BOC issues implementing guidelines.

const SLUG = 'boc-memo-124-2026-ias-prior-clearance-removed';

export default function IasClearanceMemo1242026() {
  return (
    <>
      <p className="post-lead">
        <strong>Short answer:</strong> under OCOM Memorandum No. 124-2026, signed by Customs
        Commissioner Charlito Martin R. Mendoza on November 25, 2026, the Bureau of Customs no
        longer requires automatic prior clearance from the Imports Assessment Service (IAS)
        just because a shipment falls under a certain commodity or tariff heading. Vehicles,
        heavy equipment and machinery, buses, trucks, ships and boats, iron and steel, bulk
        rice and resin are covered. Your entry is still assessed at the port, all permits still
        apply, and the IAS can still be called in when there is a specific risk or discrepancy.
      </p>

      <h2>1. What the memo says</h2>
      <p>
        The memo&rsquo;s full title is <em>&ldquo;Removal of Automatic Prior IAS Clearance Based
        on Commodity Classification and Adoption of Risk-Based Referrals to Streamline Import
        Clearance.&rdquo;</em> It is an Office of the Commissioner (OCOM) memorandum addressed to
        the Assessment and Operations Coordinating Group, the MIS and Technology Group, the IAS,
        all District and Sub-port Collectors, and the Formal Entry Divisions. Its core sentence:
      </p>
      <blockquote>
        &ldquo;&hellip;the Bureau of Customs (BOC) hereby removes automatic prior clearance from
        the Imports Assessment Service (IAS) as a condition for processing or release when
        required solely on the basis of commodity classification or tariff heading.&rdquo;
      </blockquote>
      <p>
        The memo bases this on Republic Act No. 10863, the Customs Modernization and Tariff Act
        (CMTA), and the WTO Agreement on Customs Valuation, and says the goal is to focus
        verification on shipments with identifiable risks. In plain terms: before, certain
        goods went to the IAS <em>because of what they were</em>. Now they go to the IAS only
        <em> if something about the specific shipment looks wrong</em>.
      </p>
      <p>
        You may see it reported as &ldquo;Memorandum Order 124-2026,&rdquo; &ldquo;MO
        124-2026&rdquo; or, in at least one report, &ldquo;14-2026.&rdquo; The signed document is
        <strong> OCOM Memo No. 124-2026</strong>.
      </p>

      <h2>2. Is your shipment covered?</h2>
      <p>
        The removal applies to the commodities covered by OCOM Memorandum No. 70-2025 and to
        commodities under &ldquo;similar internal directives.&rdquo; The memo names these:
      </p>
      <ul>
        <li>Automobiles and other motor vehicles</li>
        <li>Heavy equipment and other machinery</li>
        <li>Brand-new and used buses</li>
        <li>Brand-new trucks and other covered commercial vehicles</li>
        <li>Importations covered by Executive Order No. 877-A, s. 2010</li>
        <li>Ships, boats and other floating structures</li>
        <li>Iron and steel, including bulk and break-bulk shipments</li>
        <li>Bulk rice</li>
        <li>Resin</li>
      </ul>
      <div className="post-table-wrap">
        <table className="post-table post-table--text">
          <caption>Before and after Memo 124-2026, for the goods listed above</caption>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">Before</th>
              <th scope="col">Now</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">Why the IAS reviews it</th><td>Automatically, because of the commodity or tariff heading</td><td>Only on a referral for specific risk indicators or material discrepancies</td></tr>
            <tr><th scope="row">Referral grounds</th><td>Not needed; the goods were listed</td><td>Must state the issue to verify and the grounds</td></tr>
            <tr><th scope="row">Port assessment</th><td>Yes</td><td>Yes, unchanged</td></tr>
            <tr><th scope="row">Agency permits and clearances</th><td>Required</td><td>Still required</td></tr>
            <tr><th scope="row">Reference values</th><td>&mdash;</td><td>For risk assessment only, not as customs value</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        If your goods were sent to the IAS under a different directive that also required
        clearance purely by commodity or tariff heading, the &ldquo;similar internal
        directives&rdquo; clause should cover them too. The memo also says that any memoranda
        or directives inconsistent with it are repealed, amended or modified accordingly.
      </p>

      <h2>3. What did NOT change</h2>
      <p>This is the part most headlines leave out. Read it before you tell your supplier to ship.</p>
      <ul>
        <li>
          <strong>Your entry is still assessed.</strong> Authorized customs officers and
          assessment units at the port still verify the description, tariff classification and
          customs value, and compute duties and taxes &ldquo;based on complete, accurate
          declarations and supporting commercial documents.&rdquo;
        </li>
        <li>
          <strong>The IAS can still review your shipment.</strong> Officers may refer a shipment
          to the IAS when specific risk indicators or material discrepancies call for a
          specialized review of valuation or classification. The difference is that the
          referral must now state the issue to be verified and the grounds for the referral.
        </li>
        <li>
          <strong>Every permit and clearance still applies.</strong> Permits, authorizations,
          clearances, assessments, inspections and other requirements imposed by law, executive
          issuance, customs regulation or another government agency remain in effect. For steel,
          that means your <Link to="/blog/importing-steel-into-cebu">BPS import commodity
          clearance</Link> is still required; for rice and vehicles, the requirements of the
          agencies that regulate them still apply.
        </li>
        <li>
          <strong>Release still needs complete assessment.</strong> Importations may proceed to
          release only once duly assessed and all applicable requirements are met.
        </li>
      </ul>

      <h2>4. Reference values and e-VRIS: the part that matters for valuation</h2>
      <p>
        The memo directs the IAS and the MIS and Technology Group to update the Enhanced Value
        Reference Information System (e-VRIS) and other systems to identify valuation
        discrepancies, monitor import trends and flag transactions for verification. The IAS
        will also work with assessment, audit, intelligence and enforcement offices on
        possible undervaluation and misclassification.
      </p>
      <p>
        The important line for importers is this one:
      </p>
      <blockquote>
        &ldquo;Reference values and historical import data shall be used solely for risk
        assessment and verification. Customs officers shall determine customs value using the
        methods prescribed under the CMTA and the WTO Agreement on Customs Valuation.&rdquo;
      </blockquote>
      <p>
        In practice, a reference value can flag your entry for a closer look, but it should not
        replace your declared transaction value by itself. If your value is challenged, the
        assessment should go through the CMTA valuation methods, and the memo confirms that
        importers keep their rights and remedies under the CMTA and other laws. Keep that
        sentence handy if you are ever told to pay &ldquo;the reference value.&rdquo;
      </p>
      <p>
        The flip side: with fewer automatic checks, the system will lean harder on data. A low
        declared value compared with past imports of the same goods is exactly the kind of
        &ldquo;risk indicator&rdquo; that can still send your shipment to the IAS.
      </p>

      <h2>5. When does it take effect?</h2>
      <p>
        The memo says it takes effect &ldquo;upon issuance and official dissemination to all
        concerned offices, subject to applicable publication or other effectivity
        requirements.&rdquo; It was signed on November 25, 2026. Ports may roll it out at
        slightly different speeds as the memo reaches each office, so if your entry is still
        being routed to the IAS solely because of its tariff heading, ask your broker to check
        with the Formal Entry Division and cite the memo.
      </p>

            <h2>6. What it means for importers, and for Cebu</h2>
      <p>
        Commissioner Mendoza said the reform could cut cargo processing time by around three to
        five days. For bulky, high-value cargo such as vehicles, heavy equipment, steel and bulk
        rice, every extra day at the port can mean storage and demurrage charges, so removing a
        routine approval step should lower landed costs, especially for importers who file
        clean, complete entries.
      </p>
      <p>
        For importers in the Visayas who bring steel, machinery and vehicles through the Port
        of Cebu, the practical benefit is predictability: a well-documented shipment should now
        move from assessment to release without waiting in a separate queue because of its
        commodity alone.
      </p>
      <p>
        Most of what I clear at the Port of Cebu is covered by this memo: steel and H-beams,
        prefabricated structures, and heavy equipment such as excavators and tower cranes. In
        my experience, waiting for IAS clearance on these shipments took about four working
        days to a full week. That wait costs more than port storage. It adds demurrage and
        detention charges, it delays delivery to the client, and on construction jobs it can
        stop a project while the crew waits for the steel or the crane.
      </p>
      <p>
        With automatic IAS clearance gone, I expect release times to improve by the three to
        five days the Commissioner has projected, at least for clean, complete entries.
      </p>
      <p>
        <strong>A tip from experience:</strong> the IAS reviews shipments at the BOC central
        office in Manila, and referrals can still happen under the new memo. If you rely only
        on communication passing through the Port of Cebu, updates on what the IAS needs can
        arrive late. Work with a broker who has a representative or partner in Manila who can
        follow up on the IAS requirements directly, so missing documents are submitted the
        same day instead of days later.
      </p>

      <h2>7. Checklist: how to avoid a risk-based IAS referral</h2>
      <ol>
        <li>Make sure the commercial invoice shows the real transaction value, with clear terms (FOB, CFR, CIF) and any discounts explained in writing.</li>
        <li>Keep proof of payment (bank transfer or letter of credit) that matches the invoice amount.</li>
        <li>Describe goods precisely: brand, model, specifications, year model for vehicles, grade and dimensions for steel.</li>
        <li>Match the packing list, bill of lading and invoice on quantities, weights and units.</li>
        <li>Get the tariff classification right before shipping, and ask for a Tariff Commission advance ruling if the heading is doubtful.</li>
        <li>Secure all agency permits and clearances before arrival; they were never part of the IAS change.</li>
        <li>If your value is far below past imports of the same goods, prepare supporting documents (supplier price lists, contracts) in advance.</li>
      </ol>

      <PostFaq slug={SLUG} />

      <div className="post-cta">
        <h2>Importing vehicles, steel or machinery through Cebu?</h2>
        <p>
          I&rsquo;ve been a licensed customs broker in Cebu since 2011. Send me your shipment
          details and I&rsquo;ll tell you what the new rules mean for your entry.
        </p>
        <div className="post-cta-buttons">
          <Link to="/rfq" className="post-btn-primary">Request a Quote</Link>
          <Link to="/contact" className="post-btn-secondary">Contact Me</Link>
        </div>
      </div>

      <div className="post-sources">
        <h2>Sources</h2>
        <ul>
          <li>Bureau of Customs, OCOM Memorandum No. 124-2026, &ldquo;Removal of Automatic Prior IAS Clearance Based on Commodity Classification and Adoption of Risk-Based Referrals to Streamline Import Clearance,&rdquo; signed November 25, 2026 (signed copy reviewed by the author)</li>
          <li><a href="https://www.gmanetwork.com/news/money/economy/1010857/boc-drops-mandatory-pre-clearance-for-vehicles-rice-steel-imports/story/" target="_blank" rel="noopener noreferrer">GMA News: BOC drops mandatory pre-clearance for vehicles, rice, steel imports (November 26, 2026)</a></li>
          <li><a href="https://tribune.net.ph/2026/11/26/customs-cuts-red-tape-to-ease-trade-costs" target="_blank" rel="noopener noreferrer">Daily Tribune: Customs cuts red tape to ease trade costs (November 26, 2026)</a></li>
          <li><a href="https://businessmirror.com.ph/2026/11/27/boc-cuts-requirements-processes-for-imports/" target="_blank" rel="noopener noreferrer">BusinessMirror: BOC cuts requirements, processes for imports (November 27, 2026)</a></li>
          <li><a href="https://customs.gov.ph/memoranda-2025" target="_blank" rel="noopener noreferrer">Bureau of Customs: list of 2025 memoranda (OCOM Memo 15-2025, Additional Commodities Subject to IAS Clearance)</a></li>
        </ul>
        <p className="post-disclaimer">
          This article is general information, not legal advice. Customs rules and their
          implementation can change; check with your customs broker or the Bureau of Customs
          before you ship.
        </p>
      </div>
    </>
  );
}
