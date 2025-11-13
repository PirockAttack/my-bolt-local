import { createAnthropic } from '@ai-sdk/anthropic';

export function getAnthropicModel(apiKey: string) {
  const anthropic = createAnthropic({
    apiKey,
  });

  // Use a current, supported Anthropic model (Claude Sonnet 4.5)
  // Docs: "Claude API alias: claude-sonnet-4-5"
  return anthropic('claude-sonnet-4-5');
}
