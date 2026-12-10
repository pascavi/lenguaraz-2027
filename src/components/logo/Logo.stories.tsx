import { Logo } from "./Logo";

export default {
  title: "Components/Logo",
  component: Logo,
};

export const Component = {
  args: {},
  render: (args: Record<string, unknown>) => <Logo {...args} />,
};
