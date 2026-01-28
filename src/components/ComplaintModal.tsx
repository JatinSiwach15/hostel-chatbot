"use client";
import { useState } from "react";

export default function ComplaintModal({
  onClose,
}: {
  onClose: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center text-black">
      <div className="bg-white p-6 rounded-xl w-96">
        
          <>
            <h2 className="text-lg font-bold mb-4">
              Register Complaint
            </h2>

            <input className="border p-2 w-full mb-2" placeholder="Name" />
            <input className="border p-2 w-full mb-2" placeholder="Roll No" />
            <input className="border p-2 w-full mb-2" placeholder="Hostel No" />
            <textarea
              className="border p-2 w-full mb-3"
              placeholder="Complaint"
            />

            <button
              onClick={() => {
                alert("✅ Complaint Registered Successfully");
                onClose(); // closes the popup window
              }}
              className="bg-indigo-600 text-white w-full py-2 rounded-lg"
            >
              Register
            </button>

          </>
      </div>
    </div>
  );
}

