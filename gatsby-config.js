module.exports = {
  siteMetadata: {
    siteUrl: `https://albertorogano.github.io/`,
    name: 'Alberto Rogano',
    title: `Alberto Rogano | PhD Candidate in Applied Mathematics`,
    description: `PhD Candidate at Institut Polytechnique de Paris (École Polytechnique) & Researcher at ONERA / CNAM`,
    author: ``,
    github: `https://github.com/albertorogano`,
    linkedin: ``,
    about: `I am a Mathematical Engineer (MSc cum laude, Politecnico di Milano; MSc in HPC, Sorbonne Université) and currently a PhD candidate in Applied Mathematics in Fluid Mechanics at Institut Polytechnique de Paris (École Polytechnique). I conduct my research jointly at ONERA (The French Aerospace Lab, DAAA department) and Le Cnam in Paris. My research focuses on Reduced-Order Models (ROMs) and their applications in aerospace and fluid dynamics—specifically on Model Predictive Control based on domain-decomposed ROMs with adaptive hyper-reduction (approximate-then-project methods), coupled with data assimilation techniques for full-state reconstruction from sparse sensors. Previously, I worked on Machine Learning strategies to accelerate Krylov iterative solvers for CFD simulations.`,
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
  plugins: [
    `gatsby-plugin-react-helmet`,
    `gatsby-plugin-image`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        path: `${__dirname}/content/blog`,
        name: `blog`,
      },
    },
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            resolve: `gatsby-remark-images`,
            options: {
              maxWidth: 590,
              wrapperStyle: `margin: 0 0 30px;`,
            },
          },
          {
            resolve: `gatsby-remark-responsive-iframe`,
            options: {
              wrapperStyle: `margin-bottom: 1.0725rem`,
            },
          },
          `gatsby-remark-prismjs`,
          `gatsby-remark-copy-linked-files`,
          `gatsby-remark-smartypants`,
        ],
      },
    },
    {
      resolve: `gatsby-plugin-sharp`,
      options: {
        defaults: {
          formats: [`auto`, `webp`],
          placeholder: `dominantColor`,
          quality: 80,
        },
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-postcss`,
    {
      resolve: `gatsby-plugin-feed`,
      options: {
        query: `
          {
            site {
              siteMetadata {
                title
                description
                siteUrl
                site_url: siteUrl
              }
            }
          }
        `,
        feeds: [
          {
            serialize: ({ query: { site, allMarkdownRemark } }) => {
              return allMarkdownRemark.edges.map((edge) => {
                return Object.assign({}, edge.node.frontmatter, {
                  description: edge.node.excerpt,
                  date: edge.node.frontmatter.date,
                  url: site.siteMetadata.siteUrl + edge.node.fields.slug,
                  guid: site.siteMetadata.siteUrl + edge.node.fields.slug,
                  custom_elements: [{ 'content:encoded': edge.node.html }],
                });
              });
            },
            query: `
              {
                allMarkdownRemark(
                  sort: { frontmatter: { date: DESC } }
                ) {
                  edges {
                    node {
                      excerpt
                      html
                      fields { slug }
                      frontmatter {
                        title
                        date
                      }
                    }
                  }
                }
              }
            `,
            output: '/rss.xml',
            title: "Alberto Rogano's RSS Feed",
          },
        ],
      },
    },
    {
      resolve: `gatsby-plugin-google-analytics`,
      options: {
        trackingId: `ADD YOUR TRACKING ID HERE`,
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Alberto Rogano`,
        short_name: `Alberto Rogano`,
        start_url: `/`,
        background_color: `#663399`,
        theme_color: `#663399`,
        display: `minimal-ui`,
        icon: `src/images/profile.jpg`,
      },
    },
  ],
};
