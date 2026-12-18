import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "30s", target: 100 },
    { duration: "1m", target: 250 },
    { duration: "2m", target: 500 },
    { duration: "1m", target: 1000 },
    { duration: "23h55m", target: 1000 },
    { duration: "30s", target: 0 },
  ],

  thresholds: {
    http_req_failed: ["rate<0.05"],
    http_req_duration: ["p(95)<2000"],
  },

};

const BASE_URL = __ENV.BASE_URL || "aaahhhhh";

export default function () {
  const res = http.get(`${BASE_URL}/`, {
    tags: { name: "panel_home" },
  });

  check(res, {
    "status is 2xx/3xx": (r) => r.status >= 200 && r.status < 400,
  });

  sleep(1);
}
