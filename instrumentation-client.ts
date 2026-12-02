
import { initBotId } from "botid/client/core";

initBotId({
  protect: [
    {
      path: "/api/send-booking-email",
      method: "POST",
    },
  ],
});
