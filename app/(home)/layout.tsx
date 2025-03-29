import { Header } from "@/components/common/Header";
import { ReactNode } from "react";

const Layout = ({ children }: { children: ReactNode }) => {
	return (
		<>
			<Header />
			<div id="main-container" className="bg-black min-h-screen">
				<div className="py-16">{children}</div>
			</div>
		</>
	);
};

export default Layout;
