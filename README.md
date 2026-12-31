# Tor Atlas

**[Open Tor Atlas](https://sravanthbabu17.github.io/tor-atlas/)**

An interactive visual study guide to Tor pluggable transports, censorship resistance, attacks, defenses and performance trade-offs. Includes eight lessons, a reading guide, source comparisons, a survey planning desk, and viva practice.

## Four-transport reading path

[Study the four transports](https://sravanthbabu17.github.io/tor-atlas/#research/path) in Research papers. Choose a transport, open a section, check the original and practise explaining what the measurement establishes. Related works, partial previews and field reports are labelled separately. Section checkmarks are local study aids. They never mark a paper read or change screening decisions.

## Start studying

Open `docs/index.html` in your browser. The lessons and exercises run without a server or a build step. Links to original papers require an internet connection.

1. In **Lessons**, choose **Direct**, **Tor** and **Tor + bridge**. Select **Next stop** and explain who can see your IP address and who can see the destination.
2. In **Bridges & blocking**, switch from **Bridge + obfs4** to **Address exposed**. Explain why access changes even when encryption stays the same.
3. In **False positives**, change how common the target is and explain the impact on precision. The data are illustrative.
4. Read the original survey alongside **The 35-page survey**. In **Evidence**, open **Reading list** and choose **Start with six sources**. Open an original paper before marking it read.
5. In **Compare sources**, try **Speed or software bug?** Document one measurement, the test conditions and one limitation in your own words.
6. In **Survey desk**, use **Search log** and **Paper outline** to organize your own work. The sample questions and page budget are suggestions.
7. In **Viva practice**, take the quiz, review mistakes and try an oral prompt before revealing the key points.

On a phone, open **Study path** or the current section menu to reach the sidebar. Choose **How to use** for a short walkthrough.

## Data and scope

This is a dated educational snapshot, not a live monitoring tool or a Tor client. The illustrations are simulations. The source list includes research and operational reports with different evidence levels. Review the original sources before quoting or citing.

Notes and progress stay in the local browser for this copy of the site. They do not sync between devices or between the hosted and downloaded versions. Export notes and log from **Survey desk → My notes** before moving to another browser or origin. Exporting does not migrate quiz progress. Storage on local file URLs varies by browser.

This portable edition uses general study questions and citation examples. Personal file links, private documents, personal notes and platform-specific deployment files are excluded.

## Store the code on GitHub

Create a dedicated repository and select **Private** if the code is only for you. Extract the archive and upload the README and the entire docs folder to the repository root. Commit to main. Upload the extracted files, not the ZIP. You can also use GitHub Desktop to publish the extracted folder as a new repository.

## Optional public GitHub Pages site

Use these steps only if you want a publicly accessible website. Check your account plan. GitHub Free requires a public repository for Pages. A private repository on an eligible personal plan does not make the Pages website private.

1. Verify that the main branch contains docs/index.html and the files next to it.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose **main** and **/docs**. Save.
5. Check the Pages build under **Actions** and use **Visit site** in Pages settings once deployment finishes.

For a separate single-file installation, put the standalone index.html at the repository root and select **main** and **/(root)** instead. Use just one of these layouts.

[Official Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Editing

All assets are local in docs. Edit lessons.js for the curriculum, sources.js for the evidence notes, research.js for the survey desk, practice.js for the quiz, and landscape.js for the diagram. app.js controls navigation and browser storage. app.css sets the responsive layout.
