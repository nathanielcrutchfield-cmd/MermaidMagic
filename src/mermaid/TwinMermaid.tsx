import { useGame } from '../store';
import { Mermaid } from './Mermaid';

/** The evil twin as the child has designed her (anything not chosen is her automatic opposite). */
export function TwinMermaid({ still = false }: { still?: boolean }) {
  const look = useGame((s) => s.look);
  const twinLook = useGame((s) => s.twinLook);
  return <Mermaid look={look} twin twinLook={twinLook} still={still} />;
}
