import SideBare from "./Sidebare";


interface Props {
  children: React.ReactNode;
}

function SuperAdminLayout({ children }: Props) {
  return (
    <>
      <SideBare children={children}></SideBare>
    </>
  );
}

export default SuperAdminLayout;
