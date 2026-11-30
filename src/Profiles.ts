import { Mail } from 'lucide-react'
import { links } from './data'
import { GithubIcon, LinkedinIcon, OrcidIcon, ScholarIcon } from './Icons'

export const profiles = [
  { label: 'Email', href: links.email, Icon: Mail },
  { label: 'GitHub', href: links.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: links.linkedin, Icon: LinkedinIcon },
  { label: 'Google Scholar', href: links.scholar, Icon: ScholarIcon },
  { label: 'ORCID', href: links.orcid, Icon: OrcidIcon },
]
