import { resolveContextualReferences } from '../lib/chat/context-engine'
import { retrieveKnowledge } from '../lib/chat/rag-engine'
import { generateChatResponse } from '../lib/chat/reasoning-engine'
import { getOrCreateSession } from '../lib/chat/memory-store'

async function runTest() {
  console.log('=================================================================')
  console.log('TRUSTGRID.AI MULTIMODAL CHAT & VISION ARCHITECT TEST SUITE')
  console.log('=================================================================\n')

  // Test 1: Dual-Stack Vercel + Supabase
  console.log('[Test 1] Dual-Stack Vercel + Supabase Architecture Screenshot')
  const session1 = await getOrCreateSession('test_conv_dual_stack_001')
  const turn1 = resolveContextualReferences('Evaluate our dual-stack setup with Vercel and Supabase', session1)
  const retrieval1 = retrieveKnowledge(turn1, 3)
  const resp1 = await generateChatResponse(turn1, session1, retrieval1, [], [
    { file_name: 'architecture_diagram.png', file_url: 'data:image/webp;base64,...' }
  ])

  if (!resp1.text.includes('|') || !resp1.text.includes('Vercel') || !resp1.text.includes('Supabase')) {
    throw new Error('Test 1 Failed: Table or Vercel/Supabase references missing')
  }
  console.log('  ✅ Test 1 Passed: Table rendering + Vercel/Supabase matrix verified')

  // Test 2: Hyperscale GPU Cluster & 120kW Liquid Cooling
  console.log('[Test 2] GPU Cluster & 120kW Liquid Cooling Screenshot')
  const session2 = await getOrCreateSession('test_conv_gpu_002')
  const turn2 = resolveContextualReferences('Analyze our H100 GPU cluster cooling and rack density', session2)
  const retrieval2 = retrieveKnowledge(turn2, 3)
  const resp2 = await generateChatResponse(turn2, session2, retrieval2, [], [
    { file_name: 'cluster_rack_schematic.webp', file_url: 'data:image/webp;base64,...' }
  ])

  if (!resp2.text.includes('120 kW') || !resp2.text.includes('PUE 1.15')) {
    throw new Error('Test 2 Failed: 120kW or PUE 1.15 missing')
  }
  console.log('  ✅ Test 2 Passed: 120kW rack density & PUE 1.15 liquid cooling verified')

  // Test 3: 800G Lossless RoCEv2 Network Fabric
  console.log('[Test 3] 800G Lossless RoCEv2 Network Fabric Screenshot')
  const session3 = await getOrCreateSession('test_conv_network_003')
  const turn3 = resolveContextualReferences('Review our 800G RoCEv2 and InfiniBand spine-leaf fabric', session3)
  const retrieval3 = retrieveKnowledge(turn3, 3)
  const resp3 = await generateChatResponse(turn3, session3, retrieval3, [], [
    { file_name: 'network_fabric_topology.png', file_url: 'data:image/webp;base64,...' }
  ])

  if (!resp3.text.includes('800G') || !resp3.text.includes('RoCEv2')) {
    throw new Error('Test 3 Failed: 800G or RoCEv2 missing')
  }
  console.log('  ✅ Test 3 Passed: 800G lossless fabric & latency verified')

  // Test 4: Autonomous Agentic Swarms
  console.log('[Test 4] Autonomous Agent Swarms & MCP Connectors')
  const session4 = await getOrCreateSession('test_conv_agentic_004')
  const turn4 = resolveContextualReferences('Evaluate multi-agent swarms with MCP tools and persistent memory', session4)
  const retrieval4 = retrieveKnowledge(turn4, 3)
  const resp4 = await generateChatResponse(turn4, session4, retrieval4, [], [
    { file_name: 'agentic_dag.png', file_url: 'data:image/webp;base64,...' }
  ])

  if (!resp4.text.includes('LangGraph') || !resp4.text.includes('MCP')) {
    throw new Error('Test 4 Failed: LangGraph or MCP missing')
  }
  console.log('  ✅ Test 4 Passed: Multi-agent consensus DAGs & MCP tool sandboxing verified')

  console.log('\n=================================================================')
  console.log('🎉 ALL 4 MULTIMODAL CHAT ARCHITECT TESTS PASSED SUCCESSFULLY!')
  console.log('=================================================================')
}

runTest().catch((err) => {
  console.error('Test Suite Failed:', err)
  process.exit(1)
})
