import SideBare from "./Sidebare";

interface Props {
  children: React.ReactNode;
}

function MembersLayout({ children }: Props) {
  return (
    <>
      <SideBare children={children}></SideBare>
    </>
  );
}

export default MembersLayout;
