export const RESUME_URL = `${process.env.PUBLIC_URL}/Ben_Liu_CV_2026.pdf`;

export const experience = [
  {
    company: 'Kaleris – CAMS Software',
    role: 'Senior System Support Engineer',
    location: 'Burnaby, BC, Canada',
    period: 'Apr 2023 – Present',
    points: [
      [
        'Cloud Infrastructure & Operations',
        'Provisioned, secured and maintained enterprise-grade Azure and AWS environments across Dev, QA and Production, supporting client-facing services via Traffic Manager, Azure Front Door, AWS CloudFront, App Services, EKS and Azure SQL Managed Instances.',
      ],
      [
        'CI/CD & Automation',
        'Designed and maintained CI/CD pipelines for web apps, reporting services, database refreshes and internal tooling, improving deployment consistency and reducing deployment failure rates.',
      ],
      [
        'Identity & Access Management',
        'Implemented and supported Azure AD B2C, SAML, OIDC and SSO solutions, covering account provisioning, claims analysis, user-flow documentation and authentication troubleshooting.',
      ],
      [
        'Secrets & Security Management',
        'Administered secrets, tokens, certificates and secure configuration in Azure Key Vault, including rotation, SAS token extension and secure updates across environments.',
      ],
      [
        'Troubleshooting & Support',
        'Investigated application, infrastructure and networking issues across internal and production environments to support service stability.',
      ],
      [
        'Modernization & Optimization',
        'Supported Terraform refactoring, Spacelift integration, security remediation, container image maintenance and technical documentation.',
      ],
      [
        'AI-Driven Development',
        'Accelerated Infrastructure as Code development and testing cycles by leveraging GitHub Copilot for Terraform and CI/CD pipeline generation.',
      ],
    ],
  },
  {
    company: 'HKBN Enterprise Solutions – JOS',
    role: 'Senior Technical Specialist',
    location: 'Hong Kong SAR',
    period: 'Feb 2019 – Feb 2022',
    points: [
      [
        'Infrastructure Delivery',
        'Delivered infrastructure buildout, migration and upgrade projects for government and enterprise clients based on tender and RFP requirements.',
      ],
      [
        'Backup & DR',
        'Implemented Veeam and Veritas backup/disaster recovery solutions, including D2D2T, off-site replication, restore planning and recovery validation.',
      ],
      [
        'Virtualization & Storage',
        'Deployed VMware vCenter/ESXi, SAN storage and HCI platforms including HPE Nimble, HPE 3PAR, HPE StoreOnce and HPE SimpliVity.',
      ],
      [
        'Datacenter Support',
        'Performed datacenter installation, firmware and OS deployment, UAT, documentation and post-delivery maintenance support.',
      ],
    ],
  },
  {
    company: 'Atos Hong Kong',
    role: 'Technical Specialist, Backup and Recovery',
    location: 'Hong Kong SAR',
    period: 'Jul 2014 – Feb 2019',
    points: [
      [
        'Backup & Recovery Operations',
        'Delivered managed backup and recovery services across Windows, Unix, virtual and physical environments, including monitoring, failure investigation, restores and DR support.',
      ],
      [
        'Infrastructure Maintenance & Migration',
        'Supported backup infrastructure upgrades, backup data migration and ongoing service maintenance.',
      ],
      [
        'Storage & Tape Management',
        'Maintained disk storage and tape library platforms used for backup retention, recovery and operational continuity.',
      ],
      [
        'ITIL Service Management',
        'Raised and managed change and incident cases following ITIL processes.',
      ],
    ],
  },
];

export const skillGroups = [
  {
    title: 'Cloud Platforms',
    skills: [
      'Azure App Service',
      'Azure SQL MI',
      'Azure Key Vault',
      'Azure API Management',
      'Azure AD',
      'Azure Front Door',
      'Azure Container Apps',
      'AWS S3',
      'CloudFront',
      'API Gateway',
      'EKS',
    ],
  },
  {
    title: 'DevOps & IaC',
    skills: [
      'Azure DevOps',
      'Git',
      'CI/CD',
      'Terraform',
      'ARM',
      'Containers',
      'Spacelift',
    ],
  },
  {
    title: 'Identity & Security',
    skills: [
      'Azure AD B2C',
      'SAML',
      'OIDC',
      'SSO',
      'Certificates',
      'Secret rotation',
      'Vulnerability remediation',
    ],
  },
  {
    title: 'Infrastructure, Data & Scripting',
    skills: [
      'Windows Server',
      'Linux',
      'VMware vSphere',
      'Hyper-V',
      'HPE SimpliVity',
      'Networking',
      'VPN',
      'DNS',
      'Active Directory',
      'MSSQL',
      'Python',
      'JavaScript',
      'Shell',
      'C',
    ],
  },
  {
    title: 'Backup & Storage',
    skills: [
      'Veeam',
      'Veritas NetBackup',
      'Veritas Backup Exec',
      'Acronis',
      'EMC Data Domain',
      'HPE Nimble',
      'HPE StoreOnce',
      'Tape Libraries',
    ],
  },
  {
    title: 'AI & Automation',
    skills: [
      'GitHub Copilot',
      'Codex',
      'Model Context Protocol (MCP)',
      'LLM Context Management',
      'Agentic Workflows',
    ],
  },
];

export const education = [
  ['University of Toronto', 'Full Stack Web Development Certificate', '2022'],
  [
    'City University of Hong Kong',
    'Bachelor of Information Engineering',
    '2011 – 2014',
  ],
];

export const certifications = [
  ['Microsoft Certified: Azure Solutions Architect Expert', '2021'],
  ['VMware vSphere 6 Exam', '2016'],
  ['ITIL v3 Foundation Certificate', '2015'],
];

export const languages = [
  'Cantonese (Native)',
  'Mandarin (Native)',
  'English (Proficient)',
];
