// kojoc: caa check
export const VERSION = "0.1.0";

export function run(argv: string[]): number {
  if (argv.length === 0) {
    console.error("usage: kojoc FILE");
    return 2;
  }
  return 0;
}
