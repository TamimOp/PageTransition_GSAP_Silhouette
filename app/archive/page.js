import { ReactLenis } from "lenis/react";

const page = () => {
  return (
    <>
      <ReactLenis root />
      <div className="container">
        <div className="archive">
          <img src="/img_01.jpg" alt="img-1" />
          <img src="/img_02.jpg" alt="img-2" />
          <img src="/img_03.jpg" alt="img-3" />
          <img src="/img_04.jpg" alt="img-4" />
        </div>
      </div>
    </>
  );
};

export default page;
