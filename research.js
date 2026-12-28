// Edit research-theme titles, descriptions, and rich summaries here.
window.researchContent = {
  themes: [
    {
      id: 'walks',
      eyebrowEn: '01 · Dynamics',
      eyebrowHi: '०१ · गतिकी',
      titleEn: 'Quantum Walks',
      titleHi: 'क्वांटम वॉक्स',
      descriptionEn: 'Coined and multi-component walkers, quantum magic, inhomogeneous coins, and hybrid entanglement generation.',
      descriptionHi: 'क्वांटम मैजिक, असमान कॉइन्स, मल्टी-कंपोनेंट वॉकर और हाइब्रिड एंटैंगलमेंट निर्माण।',
      summaryEn: String.raw`
        <p>A discrete-time quantum walk evolves a state across position and an internal coin degree of freedom. For a one-dimensional walk with a position-independent coin operator \(C\), one step is
        \[
          \left|\Psi_{t+1}\right\rangle = S(C\otimes I)\left|\Psi_t\right\rangle,
        \]
        where \(S\) shifts the walker conditionally on its coin state. This compact rule produces interference patterns that have no direct classical-walk analogue.</p>
        <p>Spatially varying coins replace \(C\otimes I\) by
        \[
          C_{\mathrm{pos}}=\sum_x C_x\otimes |x\rangle\langle x|,
          \qquad U=S\,C_{\mathrm{pos}},
        \]
        giving a useful setting for studying inhomogeneous dynamics and Parrondo-type effects. A broader question is how non-stabilizer resources such as quantum magic develop during the walk, and how walk dynamics can be used to prepare hybrid entangled states.</p>
        <p>Related work:
          <a class="text-tealDeep hover:underline" href="#publications" onclick="navigateToPublication('mittal2026magic'); return false;">quantum magic in a discrete-time walk</a>,
          <a class="text-tealDeep hover:underline" href="#publications" onclick="navigateToPublication('mittal2024parrondo'); return false;">Parrondo's paradox with inhomogeneous coins</a>,
          <a class="text-tealDeep hover:underline" href="#publications" onclick="navigateToPublication('mittal2026interacting'); return false;">locally interacting walkers</a>, and
          <a class="text-tealDeep hover:underline" href="#publications" onclick="navigateToPublication('singh2025hybrid'); return false;">hybrid entangled-state generation</a>.
        </p>`,
      summaryHi: String.raw`
        <p>डिस्क्रीट-टाइम क्वांटम वॉक में स्थिति और आंतरिक कॉइन अवस्था साथ-साथ विकसित होती हैं। एक-आयामी वॉक और स्थिति-स्वतंत्र कॉइन ऑपरेटर \(C\) के लिए एक कदम
        \[
          \left|\Psi_{t+1}\right\rangle = S(C\otimes I)\left|\Psi_t\right\rangle
        \]
        से दिया जाता है, जहाँ \(S\) कॉइन अवस्था के अनुसार वॉकर को स्थानांतरित करता है। इस विकास से ऐसे इंटरफ़ेरेंस पैटर्न बनते हैं जो शास्त्रीय वॉक से अलग हैं।</p>
        <p>यदि कॉइन स्थिति के साथ बदलता है, तो
        \[
          C_{\mathrm{pos}}=\sum_x C_x\otimes |x\rangle\langle x|,
          \qquad U=S\,C_{\mathrm{pos}}.
        \]
        इस ढाँचे से असमान गतिकी, Parrondo प्रभाव, क्वांटम मैजिक और हाइब्रिड एंटैंगल्ड अवस्थाओं के निर्माण का अध्ययन किया जा सकता है।</p>
        <p>संबंधित शोध:
          <a class="text-tealDeep hover:underline" href="#publications" onclick="navigateToPublication('mittal2026magic'); return false;">क्वांटम वॉक में क्वांटम मैजिक</a>,
          <a class="text-tealDeep hover:underline" href="#publications" onclick="navigateToPublication('mittal2024parrondo'); return false;">असमान कॉइन्स के साथ Parrondo का विरोधाभास</a>,
          <a class="text-tealDeep hover:underline" href="#publications" onclick="navigateToPublication('mittal2026interacting'); return false;">स्थानीय रूप से परस्पर क्रिया करने वाले वॉकर</a>, और
          <a class="text-tealDeep hover:underline" href="#publications" onclick="navigateToPublication('singh2025hybrid'); return false;">हाइब्रिड एंटैंगल्ड अवस्था निर्माण</a>।
        </p>`,
    },
    {
      id: 'fewBody',
      eyebrowEn: '02 · Correlations',
      eyebrowHi: '०२ · सहसंबंध',
      titleEn: 'Few-Body & Tilted Lattices',
      titleHi: 'फ़्यू-बॉडी और झुके हुए लैटिस',
      descriptionEn: 'Locally interacting walkers, density-assisted tunneling of bosons, disorder, and multi-component fermions.',
      descriptionHi: 'स्थानीय रूप से परस्पर क्रिया करने वाले वॉकर, बोसॉन टनलिंग और डिसऑर्डर गतिकी।',
      summaryEn: '',
      summaryHi: '',
    },
    {
      id: 'geometry',
      eyebrowEn: '03 · Geometry',
      eyebrowHi: '०३ · ज्यामिति',
      titleEn: 'Geometric Phase & Topology',
      titleHi: 'ज्यामितीय फ़ेज़ और टोपोलॉजी',
      descriptionEn: 'Majorana star representation, null phase curves, non-Hermitian topological phases, and cavity-QED effects.',
      descriptionHi: 'मेजराना स्टार प्रतिनिधित्व, नल फ़ेज़ कर्व्स, नॉन-हर्मिशियन टोपोलॉजिकल फ़ेज़ और कैविटी-QED।',
      summaryEn: '',
      summaryHi: '',
    },
  ],
};
