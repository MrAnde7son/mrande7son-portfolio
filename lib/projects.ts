export interface Project {
  title: string
  description: string
  tags: string[]
  href?: string
}

export const projects: Project[] = [
  {
    title: 'Impacket',
    description:
      'Contributed to the Python library for working with network protocols, widely used in penetration testing.',
    href: 'https://github.com/fortra/impacket',
    tags: ['Python', 'Network Security', 'Penetration Testing'],
  },
  {
    title: 'MITRE ATT&CK',
    description:
      'Contributed to the public knowledge base of adversary tactics and techniques.',
    href: 'https://attack.mitre.org/',
    tags: ['Threat Intelligence', 'Framework'],
  },
  {
    title: 'Atomic Red Team',
    description:
      'Contributed to the open-source library of tests for checking defenses against ATT&CK techniques.',
    href: 'https://github.com/redcanaryco/atomic-red-team',
    tags: ['Red Teaming', 'Detection Engineering', 'Attack Simulation'],
  },
  {
    title: 'Neomodel',
    description:
      'Contributed to the Python object graph mapper for the Neo4j graph database.',
    href: 'https://github.com/neo4j-contrib/neomodel',
    tags: ['Python', 'Neo4j', 'Graph Database'],
  },
  {
    title: 'PowerSploit',
    description:
      'Contributed to the PowerShell post-exploitation framework used by red teams.',
    href: 'https://github.com/PowerShellMafia/PowerSploit',
    tags: ['PowerShell', 'Post-Exploitation', 'Red Teaming'],
  },
  {
    title: 'PowerShell Toolkit',
    description:
      'My own Active Directory scripts for red teaming and auditing.',
    href: 'https://github.com/MrAnde7son/PowerShell',
    tags: ['PowerShell', 'Active Directory', 'Security Testing'],
  },
]
