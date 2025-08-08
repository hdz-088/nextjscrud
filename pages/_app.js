import "@/styles/globals.css";
import { Poppins } from "next/font/google";
import CustomThemeProvider from "../components/ThemeProvider";
import "@mui/x-data-grid/themeAugmentation";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export default function App({ Component, pageProps }) {
  return (
    <CustomThemeProvider>
      <main className={poppins.className}>
        <Component {...pageProps} />
      </main>
    </CustomThemeProvider>
  );
}
