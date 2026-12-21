import { useState } from "react";
import { imagesProvider } from "../../../helpers/imgProvider";
import Button from "../../commonComponent/Button";
import Container from "../../commonComponent/Container";

const Subscribe = () => {
  const [submitted, setSubmitted] = useState(false);
  const subimg = [
    imagesProvider.subone,
    imagesProvider.subtwo,
    imagesProvider.subthree,
    imagesProvider.subfour,
    imagesProvider.subfive,
  ];

  return (
    <div data-aos="fade-up" className="py-[72px] bg-secondary_700">
      <Container>
        <div className="flex flex-col items-center">
          <h1 className="text-center text-gray_00 heading1">
            Subscribe to our newsletter
          </h1>

          <p className="w-full max-w-xl pt-3 pb-8 text-center text-gray_100">
            Get product news and special offers in your inbox.
          </p>

          <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} className="flex w-full max-w-xl flex-col gap-3 rounded bg-gray_00 p-3 sm:flex-row">
            <input
              required
              type="email"
              aria-label="Email address"
              className="min-w-0 flex-1 rounded border border-gray_100 p-3"
              placeholder="Email address"
            />

            <Button type="submit" className={"!bg-primary_500 !text-gray_00 py-3"}>
              Subscribe
            </Button>
          </form>
          {submitted && <p role="status" className="mt-3 text-center text-sm text-gray_00">Newsletter sign-up needs a mailing-list backend; your address was not sent.</p>}

          <div className="mt-8 mb-6 h-px w-full max-w-xl bg-gray_400"></div>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {subimg.map((img, index) => (
              <div key={index}>
                <img
                  src={img}
                  alt={`sub-image-${index}`}
                  className="h-14 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Subscribe;