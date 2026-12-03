export function About() {
  return (
    <section className="about" id="how-it-works" aria-labelledby="about-title">
      <h2 id="about-title">How this works, and what it can't tell you</h2>
      <div className="about-grid">
        <div>
          <h3>What the number means</h3>
          <p>
            Phenotypic Age comes from Levine and colleagues (<cite>Aging</cite>, 2018). They took
            calendar age and nine routine blood markers from US adults in the NHANES III survey and
            fitted a model of who died over the following years. Your Phenotypic Age is the calendar
            age at which the average person in that data had the same predicted mortality risk as you.
          </p>
          <p>
            A Phenotypic Age below your calendar age means your markers look like those of a
            younger person, on this one measure.
          </p>
        </div>
        <div>
          <h3>Where epigenetics comes in</h3>
          <p>
            In the same paper, the authors trained a DNA-methylation predictor of this score, known
            as DNAm PhenoAge, one of the well-known epigenetic clocks. That clock needs a methylation
            array from a lab. This page uses the blood-chemistry version, which you can work out from
            a standard panel. It does not measure your DNA.
          </p>
        </div>
        <div>
          <h3>Read it with care</h3>
          <ul>
            <li>It is a research measure of risk across a population, not a diagnosis. Discuss abnormal results with a clinician.</li>
            <li>One test is noisy. A cold or recent infection can raise CRP and white cells for weeks. Trends over several tests mean more than one result.</li>
            <li>The what-if tool shows what the formula does. It doesn't show what would happen to your health. Bringing one marker down with a drug isn't the same as the underlying change the marker reflects.</li>
            <li>Labs use different methods and reference ranges. The typical ranges shown here are broad adult ranges.</li>
          </ul>
        </div>
        <div>
          <h3>The formula</h3>
          <p className="formula">
            xb = −19.907 − 0.0336·albumin + 0.0095·creatinine + 0.1953·glucose + 0.0954·ln(CRP)
            − 0.0120·lymphocyte% + 0.0268·MCV + 0.3306·RDW + 0.00188·ALP + 0.0554·WBC + 0.0804·age
          </p>
          <p className="formula">
            M = 1 − exp(−1.51714 · e<sup>xb</sup> / 0.0076927)
            <br />
            Phenotypic Age = 141.50 + ln(−0.0055305 · ln(1 − M)) / 0.090165
          </p>
          <p className="muted small">
            Units: albumin g/L, creatinine µmol/L, glucose mmol/L, CRP mg/dL, MCV fL, RDW %, ALP U/L,
            WBC 10³/µL. Full-precision constants follow the BioAge R package. Everything is calculated
            in your browser. Nothing you enter is sent anywhere.
          </p>
        </div>
      </div>
      <p className="refs small">
        Levine ME et al. An epigenetic biomarker of aging for lifespan and healthspan. <cite>Aging</cite>{' '}
        2018;10(4):573–591. <a href="https://doi.org/10.18632/aging.101414">doi:10.18632/aging.101414</a>
      </p>
    </section>
  )
}
