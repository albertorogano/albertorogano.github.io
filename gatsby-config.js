module.exports = {
  siteMetadata: {
    // URL pubblico del tuo sito
    siteUrl: `https://albertorogano.github.io/`,
    // Il tuo nome
    name: 'Alberto Rogano',
    // Titolo della scheda del browser
    title: `Alberto Rogano | PhD Candidate in Applied Mathematics`,
    // Breve descrizione sotto il nome
    description: `PhD Candidate at Institut Polytechnique de Paris (École Polytechnique) & Researcher at ONERA / CNAM`,
    // Opzionale: handle Twitter/X (lascia vuoto se non lo usi)
    author: ``,
    // Link al tuo profilo GitHub aggiornato
    github: `https://github.com/albertorogano`,
    // Inserisci il tuo link LinkedIn (o lascialo vuoto '')
    linkedin: ``,
    // Sezione "About Me"
    about: `I am a Mathematical Engineer (MSc cum laude, Politecnico di Milano; MSc in HPC, Sorbonne Université) and currently a PhD candidate in Applied Mathematics in Fluid Mechanics at Institut Polytechnique de Paris (École Polytechnique). I conduct my research jointly at ONERA (The French Aerospace Lab, DAAA department) and Le Cnam in Paris. My research focuses on Reduced-Order Models (ROMs) and their applications in aerospace and fluid dynamics—specifically on Model Predictive Control based on domain-decomposed ROMs with adaptive hyper-reduction (approximate-then-project methods), coupled with data assimilation techniques for full-state reconstruction from sparse sensors. Previously, I worked on Machine Learning strategies to accelerate Krylov iterative solvers for CFD simulations.`,
    // Progetti e lavori di ricerca principali
    projects: [
      {
        name: 'Adaptive Empirical Quadrature for Projection-Based ROMs',
        description:
          'Developed an adaptive hyper-reduction strategy using clustered Non-Negative Least Squares (NNLS) over a sliding window of snapshots, achieving speed-ups of 34.7x (circular cylinder, Re=100) and 60.1x (fluidic pinball, Re=110) in quadrature updates compared to cold-start solvers.',
        link: 'https://github.com/albertorogano',
      },
      {
        name: 'Full-State Reconstruction & Data Assimilation via UKF',
        description:
          'Proposed an online pipeline coupling an Unscented Kalman Filter (UKF) with adaptive HR-ROMs to reconstruct the full flow state from sparse sensor measurements and jointly update the reduced basis and empirical quadrature (4th ERCOFTAC Workshop on ML for Fluid Dynamics, 2027).',
        link: 'https://www.ercoftac.org/ml4fluids/',
      },
      {
        name: 'Machine Learning for Krylov Solvers in CFD',
        description:
          'Optimized a Deep Learning prototype at ONERA to define optimal initial guesses for the GMRES iterative solver and evaluate computational gains in CFD test cases.',
        link: 'https://github.com/albertorogano/Thesis_MLGMRES_CFD',
      },
      {
        name: 'Neumann-to-Dirichlet FEM C++ Library',
        description:
          'Developed a C++ library for Finite Element Methods during my MSc in Mathematical Modelling (HPC) at Sorbonne Université.',
        link: 'https://github.com/albertorogano',
      },
    ],
    // Esperienze lavorative e percorsi accademici
experience: [
      {
        name: 'ONERA / Le Cnam - Institut Polytechnique de Paris (École Polytechnique)',
        description:
          'PhD Candidate & Researcher in Applied Mathematics in Fluid Mechanics (DAAA Department), 2025 - Present. Topic: Model Predictive Control based on domain-decomposed ROMs with adaptive hyper-reduction.',
        link: 'https://www.onera.fr/',
      },
      {
        name: 'ACI Sport (Formula 2, Formula 3, Italian Formula 4)',
        description:
          'Technical Verifier at Monza and Misano Adriatico circuits, 2025. Technical inspections on grid tires, driver gear/safety compliance, car safety, chassis dimensions, brakes, and shock absorbers.',
        link: 'https://www.acisport.it/',
      },
      {
        name: 'ONERA (The French Aerospace Lab)',
        description:
          'Researcher in Numerical Methods for Fluid Dynamics (DAAA Department), 2024. Machine learning strategies to enhance Krylov iterative solvers for CFD simulations.',
        link: 'https://www.onera.fr/',
      },
      {
        name: 'PyGirls / Boston Consulting Group (BCG)',
        description:
          'Volunteer Python Teacher, 2026. Taught Python to girls aged 12 to 17 to promote women in STEM.',
        link: '',
      },
      {
        name: 'Politecnico di Milano',
        description:
          'MSc in Mathematical Engineering (110/110 cum laude, 2022 - 2025) & BSc in Mathematical Engineering (2019 - 2022).',
        link: 'https://www.polimi.it/',
      },
      {
        name: 'Sorbonne Université',
        description:
          'MSc in Mathématiques de la Modélisation - Major in High Performance Computing, 2023 - 2024.',
        link: 'https://www.sorbonne-universite.fr/',
      },
    ],
    // Interessi di ricerca e competenze tecniche
    skills: [
      {
        name: 'Research Interests',
        description:
          'Reduced-Order Models (ROMs), Adaptive Hyper-Reduction, Data Assimilation, Machine Learning, AI for Physics, Numerical Simulations, HPC, CFD',
      },
      {
        name: 'Programming & Frameworks',
        description:
          'Python, C, C++, MATLAB, PyTorch, TensorFlow, MPI, CUDA, R, SQL, LaTeX, FreeFEM++, Phoenics, Git',
      },
      {
        name: 'Languages',
        description: 'Italian (Native / C2), English (C1), French (C1)',
      },
    ],
  },
```[cite: 11, 12, 53, 54]

*(Nota: se vuoi, in fondo al file sotto `gatsby-plugin-manifest` cambia `name: 'devfolio'` e `short_name: 'devfolio'` in `'Alberto Rogano'`. Quando salvi con **Commit changes**, ricordati di passare in **Settings → Pages** e impostare **GitHub Actions** come sorgente con il file `.github/workflows/deploy.yml` che ti ho girato prima!)*

Se ti fa piacere aggiungere anche le esperienze nel motorsport (ACI Sport F2/F3/F4) o nella musica (Trident Music / RapAdvisor)[cite: 53, 54], dimmelo e te le inserisco in un attimo, altrimenti lasciamo il profilo super focalizzato sul lato accademico/ricerca.

