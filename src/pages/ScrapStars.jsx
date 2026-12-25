import { useEffect, useState } from "react";
import Swipe from "../components/Swipe";
import "../styles/home.css";
import RandomLoader from "../components/RandomLoader";
import ScrapNotice from "../components/ScrapNotice";

const URL = "https://stars-near-earth-api.enriquechavezr.com/getStars";

// When Wikipedia limits the scraper, the API still answers 200 but most
// systems come without images, so that response counts as empty too.
function isEmptyResult(systems) {
  if (!Array.isArray(systems)) return true;

  const withImages = systems.filter(
    (system) => system?.stars?.[0]?.images?.length > 0
  );
  return withImages.length === 0 || withImages.length < systems.length / 2;
}

export default function ScrapStars() {
  // "loading" | "success" | "empty" | "error"
  const [status, setStatus] = useState("loading");
  const [systems, setSystems] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        const response = await fetch(URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const result = await response.json();

        if (isEmptyResult(result)) {
          setStatus("empty");
          return;
        }

        setSystems(result);
        setStatus("success");
      } catch (error) {
        // The page was closed before the request finished
        if (controller.signal.aborted) return;

        console.error(error);
        setStatus("error");
      }
    };

    document.title = "Stars Near Earth";
    fetchData();

    return () => controller.abort();
  }, []);

  return (
    <div>
      {status === "error" && (
        <ScrapNotice
          title="An error occurred"
          message="The stars could not be scraped."
        />
      )}
      {status === "empty" && (
        <ScrapNotice
          title="Stars unavailable"
          message="Wikipedia may have limited the scraping for this tool."
        />
      )}
      <div id="title">
        {status === "loading" && <RandomLoader />}
        {status === "success" && <Swipe systems={systems} />}
      </div>
      <div id="stars"></div>
      <div id="stars2"></div>
      <div id="stars3"></div>
    </div>
  );
}
