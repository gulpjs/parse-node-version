/**
 * Takes a node version string and returns an object with the `major`/`minor`/`patch`  and `pre`/`build` keys. If the version doesn't contain any pre-release or build information, the properties will be returned as empty string.
 *
 * @param {string} version node version string.
 * @returns {object | string} node version object or empty string otherwise.
 */
export default function parseNodeVersion(version) {
  const match = version.match(
    /^v(\d{1,2})\.(\d{1,2})\.(\d{1,2})(?:-([0-9A-Za-z-.]+))?(?:\+([0-9A-Za-z-.]+))?$/,
  ); // eslint-disable-line max-len
  if (!match) {
    throw new Error(`Unable to parse: ${version}`);
  }

  return {
    major: parseInt(match[1], 10),
    minor: parseInt(match[2], 10),
    patch: parseInt(match[3], 10),
    pre: match[4] ?? "",
    build: match[5] ?? "",
  };
}
