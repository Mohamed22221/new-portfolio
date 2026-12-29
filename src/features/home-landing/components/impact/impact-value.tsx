/** The metric's number. Each digit is a column that counts up from 0 when the list comes into view. */
export function ImpactValue({ value }: { value: string }) {
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="flex justify-center">
        {Array.from(value, (character, index) =>
          /\d/.test(character) ? (
            <span key={index} className="flex h-[1lh] flex-col justify-end overflow-y-clip">
              <span className="flex shrink-0 flex-col items-center motion-safe:group-data-entrance/impact:animate-roll">
                {/* Only the last digit takes up width, so the number is spaced like normal text. */}
                {Array.from({ length: Number(character) }, (_, digit) => (
                  <span key={digit} className="flex w-0 justify-center">
                    {digit}
                  </span>
                ))}
                <span>{character}</span>
              </span>
            </span>
          ) : (
            <span key={index}>{character}</span>
          ),
        )}
      </span>
    </>
  );
}
