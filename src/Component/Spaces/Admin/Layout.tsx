import SideBare from "./Sidebare";


interface Props {
  children: React.ReactNode;
}

function AdminLayout({ children }: Props) {
  return <SideBare children={children}></SideBare>;
}

export default AdminLayout;
