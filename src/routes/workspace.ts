export const workspaceSections = {
  plan: 'Plan',
  preview: 'Preview',
  requirements: 'Requirements',
  agents: 'AI team',
  tests: 'Tests',
  deploy: 'Deploy',
  code: 'Code',
  activity: 'Activity',
} as const;

export function workspaceSection(value: string): keyof typeof workspaceSections | undefined {
  return (Object.keys(workspaceSections) as (keyof typeof workspaceSections)[])
    .find(key => key === value || workspaceSections[key] === value);
}

export function workspacePath(id: string, section = 'Plan') {
  return `/projects/${encodeURIComponent(id)}/${workspaceSection(section) || 'plan'}`;
}
