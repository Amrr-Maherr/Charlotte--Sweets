"use client";

import Loader from "@/components/Loader";

type AdDetailsViewProps = {
  Data: any;
  loading: any;
};

function AdDetailsView({ Data, loading }: AdDetailsViewProps) {

  return (
    <section>
      {loading ? (
        <Loader />
      ) : (
        <div className="container single-add-container">
          <div className="row single-add-row">
            <div className="col-12 single-add-col">
              <div className="single-add-card shadow">
                <div className="single-add-image mb-3">
                  <img src={Data.image} alt={Data.title || "Ad Image"} />
                </div>
                <div className="single-add-title">
                  <p>{Data.title}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AdDetailsView;
