import React, { useEffect } from "react";

interface DetectOutsideProps {
  ref: React.RefObject<HTMLDivElement>;
  callback: () => void;
}

function useDetectOutside({ ref, callback }: DetectOutsideProps) {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        const isConfirmed = window.confirm("Are you sure you want to delete this task?");
        if (isConfirmed) {
          callback(); // Proceed with deletion
        }
      }
    };

   // document.addEventListener("mousedown", handleClickOutside);

    return () => {
     // document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ref, callback]);

  return ref;
}

export default useDetectOutside;



// Original code ------------------------------->
// import React, { useEffect } from "react";

// interface DetectOutsideProps {
//   ref: React.RefObject<HTMLDivElement>;
//   callback: () => void;
// }

// function useDetectOutside({ ref, callback }: DetectOutsideProps) {
//   useEffect(() => {
//     // handler to detect clicks outside the ref
//     const handleClickOutside = (event: any) => {
//       if (ref.current && !ref.current.contains(event.target)) {
//         callback();
//       }
//     };

//     // add event listener
//     document.addEventListener("mousedown", handleClickOutside);

//     // cleanup
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [ref, callback]);

//   return ref;
// }

// export default useDetectOutside;
