import type { Route } from "./+types/home";
import { CustomForm } from "~/components/CustomForm";

export async function action(_: Route.ActionArgs) {
  // Handle POST request action here
  console.log("Home action called");

  return null;
}

export default function Home() {
  return (
    <main>
      <h1>Home</h1>
      <br />
      <h2>Some form</h2>
      <CustomForm method="post">
        <button type="submit">Submit POST Request</button>
        <input hidden name="csrf" value="dummy-csrf-token" />
      </CustomForm>
      <br />
      <h2>Another one</h2>
      <CustomForm method="post">
        <button type="submit">Submit POST Request</button>
      </CustomForm>
    </main>
  );
}
