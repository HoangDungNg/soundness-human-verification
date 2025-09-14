import { Container } from "@/components/Container"
import { Instruction } from "@/components/Instruction"
import { NodeLinkGraph } from "@/components/NodeLinkGraph"
import { Portal } from "@/components/Portal"

export const HumanVerification = () => {
  return (
    <Container
      // className="p-8 md:flex flex-col md:h-full"
      className="p-8"
    >
      <Instruction />
      <Portal />
      {/* <NodeLinkGraph /> */}
    </Container>
  )
}
