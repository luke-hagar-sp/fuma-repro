import { generateFiles } from 'fumadocs-openapi';
import { openapi } from '@/lib/openapi';

void generateFiles({
  input: openapi,
  per: "operation",
  groupBy: "tag",
  output: "/content/docs/Identity-Security-Cloud/API/v2025",
  includeDescription: true,
});