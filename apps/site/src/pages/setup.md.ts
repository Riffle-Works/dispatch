import type { APIRoute } from 'astro';

import { AGENT_SETUP } from '../lib/agentSetup';

// /setup.md: the steps an agent follows to install and connect Dispatch, so
// the prompt people paste can be one line.
export const GET: APIRoute = () =>
  new Response(AGENT_SETUP, {
    headers: { 'content-type': 'text/markdown; charset=utf-8' },
  });
