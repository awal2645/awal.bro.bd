<?php

return [

    'updated' => '2026-12-20',

    // Bump after changing any file in public/js/tools to bust browser caches.
    'version' => '20261220-5',

    'categories' => [
        'bangla' => 'Bangla',
        'image' => 'Image',
        'pdf' => 'PDF',
        'media' => 'YouTube & Media',
        'calculator' => 'Calculators',
        'developer' => 'Developer',
        'seo' => 'SEO',
        'writing' => 'Writing',
        'security' => 'Security',
    ],

    'items' => [

        'bangla-date-today' => [
            'name' => 'Bangla Date Today & Converter (আজকের বাংলা তারিখ)',
            'short' => 'Today’s Bangla, English and Hijri date — and convert any date between calendars.',
            'title' => 'আজকের বাংলা তারিখ — Bangla Date Today & Bangla Calendar Converter',
            'description' => 'আজ বাংলা কত তারিখ? See today’s Bangla date (বঙ্গাব্দ), English date and Hijri date, plus the season (ঋতু). Convert any English date to Bangla date and back using the revised Bangladesh calendar.',
            'keywords' => 'আজকের বাংলা তারিখ, aj bangla koto tarikh, bangla date today, bangla calendar 1433, english to bangla date converter, বঙ্গাব্দ, বাংলা ক্যালেন্ডার',
            'category' => 'bangla',
            'glyph' => '১৪',
            'accent' => ['#2ee59d', '#c8ff53'],
            'script' => 'bangla-date',
            'vendor' => ['/js/tools/bn-cal.js'],
            'steps' => [
                'Today’s Bangla, English and Hijri dates appear automatically (Bangladesh time).',
                'To convert, pick an English date — the Bangla date, weekday and season update instantly.',
                'Or enter a Bangla day, month and year to find the English date.',
            ],
            'faqs' => [
                ['Which Bangla calendar does this use?', 'The revised Bangladesh calendar adopted in 2019 (1426 বঙ্গাব্দ): বৈশাখ to আশ্বিন have 31 days, কার্তিক to মাঘ and চৈত্র have 30, and ফাল্গুন has 29 days (30 in a leap year). পহেলা বৈশাখ is always 14 April.'],
                ['Why might the Hijri date differ by a day?', 'The Hijri date is calculated astronomically. In Bangladesh it officially depends on moon sighting, so it can differ by one day.'],
                ['Are dates before 2019 accurate?', 'Before 2019 Bangladesh used slightly different month lengths, so for older dates the Bangla day can be off by one in some months.'],
            ],
        ],

        'bijoy-to-unicode' => [
            'name' => 'Bijoy to Unicode Converter (বিজয় থেকে ইউনিকোড)',
            'short' => 'Convert SutonnyMJ / Bijoy text to Unicode Bangla and back — instantly.',
            'title' => 'Bijoy to Unicode Converter — বিজয় থেকে ইউনিকোড ও ইউনিকোড থেকে বিজয়',
            'description' => 'Free Bijoy to Unicode and Unicode to Bijoy converter. Convert SutonnyMJ / Bijoy Bangla text so it works on Facebook, websites and Google Docs — or convert Unicode back to Bijoy for print and design. Conjuncts handled correctly.',
            'keywords' => 'bijoy to unicode, unicode to bijoy, বিজয় থেকে ইউনিকোড, sutonnymj to unicode, bangla converter, bijoy converter online',
            'category' => 'bangla',
            'glyph' => 'অ',
            'accent' => ['#c8ff53', '#53e8ff'],
            'module' => true,
            'steps' => [
                'Choose the direction: Bijoy → Unicode or Unicode → Bijoy.',
                'Paste your text — it converts as you type.',
                'Copy the result. Bijoy output needs the SutonnyMJ font to display correctly.',
            ],
            'faqs' => [
                ['Why does my Bijoy text look like English letters?', 'Bijoy text is stored as Latin characters that only look Bangla in fonts like SutonnyMJ. Converting to Unicode makes it real Bangla text that works everywhere — Facebook, Gmail, websites and search engines.'],
                ['Are conjuncts (যুক্তাক্ষর) converted correctly?', 'Yes. The converter reorders pre-base vowel signs (ি, ে, ৈ), reph (র্) and phala forms, so words like প্রধানমন্ত্রী, বিশ্ববিদ্যালয় and স্বাধীনতা convert correctly in both directions.'],
                ['Is my text uploaded?', 'No. Conversion runs entirely in your browser.'],
            ],
        ],

        'youtube-thumbnail-downloader' => [
            'name' => 'YouTube Thumbnail Downloader',
            'short' => 'Get every thumbnail of a YouTube video or Short in HD — up to 1280×720.',
            'title' => 'YouTube Thumbnail Downloader — Download HD Thumbnails (1280×720)',
            'description' => 'Download YouTube video and Shorts thumbnails in all sizes: max resolution HD (1280×720), SD, HQ, MQ and default. Paste a YouTube link and save the image in one click.',
            'keywords' => 'youtube thumbnail downloader, download youtube thumbnail, youtube thumbnail hd, yt thumbnail download, youtube shorts thumbnail, thumbnail grabber',
            'category' => 'media',
            'glyph' => '▶',
            'accent' => ['#ff5e7a', '#ff9f43'],
            'steps' => [
                'Copy the link of any YouTube video or Short.',
                'Paste it and press Get thumbnails.',
                'Download the size you need — HD (1280×720) is best for previews and blog posts.',
            ],
            'faqs' => [
                ['Why is the HD (maxres) thumbnail missing for some videos?', 'YouTube only creates the 1280×720 version for videos uploaded in HD. For older or low-resolution videos, use the SD (640×480) or HQ (480×360) image.'],
                ['Can I use the thumbnail anywhere?', 'Thumbnails belong to the video’s creator. Using them to link to or review the video is common, but ask for permission before re-using them commercially.'],
                ['Does it work with YouTube Shorts?', 'Yes. Paste a youtube.com/shorts/… link and the tool finds the video ID automatically.'],
            ],
        ],

        'image-compressor' => [
            'name' => 'Image Compressor',
            'short' => 'Shrink JPG, PNG and WebP images by up to 80% — batch, private, no upload.',
            'title' => 'Image Compressor — Compress JPG, PNG & WebP Online (No Upload)',
            'description' => 'Compress images online for free. Reduce JPG, PNG and WebP file size by up to 80% with adjustable quality, batch processing and ZIP download. Images are processed in your browser and never uploaded.',
            'keywords' => 'image compressor, compress image, reduce image size, compress jpg, compress png, image size reducer, photo compressor online',
            'category' => 'image',
            'glyph' => '⇲',
            'accent' => ['#53e8ff', '#2ee59d'],
            'partial' => 'image-tool',
            'mode' => 'compress',
            'script' => 'image-tool',
            'vendor' => ['/vendor/jszip/jszip.min.js'],
            'steps' => [
                'Drop one or more images (JPG, PNG, WebP) into the box.',
                'Adjust the quality — 70–80 keeps photos sharp while cutting the size a lot.',
                'Download each image or all of them as a ZIP.',
            ],
            'faqs' => [
                ['How much can an image be compressed?', 'Photos usually shrink 50–80% at quality 70–80 with no visible difference. Screenshots and graphics compress best as WebP.'],
                ['Why did my PNG barely get smaller?', 'PNG is lossless, so quality has no effect. Convert it to WebP or JPEG in the format menu for a much smaller file.'],
                ['Are my photos uploaded?', 'No. Compression runs entirely in your browser, so private photos never leave your device.'],
            ],
        ],

        'image-resizer' => [
            'name' => 'Image Resizer',
            'short' => 'Resize photos to exact pixels or a percentage — perfect for forms and social media.',
            'title' => 'Image Resizer — Resize Photos in Pixels or Percentage Online',
            'description' => 'Resize images online to exact width and height in pixels or by percentage, with aspect ratio lock. Ideal for job application photos, passport-size uploads and social media. Batch resize, private and free.',
            'keywords' => 'image resizer, resize image, photo resizer, resize image in pixels, resize photo for online application, change image size',
            'category' => 'image',
            'glyph' => '⤡',
            'accent' => ['#9c63ff', '#53e8ff'],
            'partial' => 'image-tool',
            'mode' => 'resize',
            'script' => 'image-tool',
            'vendor' => ['/vendor/jszip/jszip.min.js'],
            'steps' => [
                'Drop your images into the box.',
                'Enter a width and/or height in pixels, or choose a percentage. Keep “lock aspect ratio” on to avoid stretching.',
                'Download the resized images one by one or as a ZIP.',
            ],
            'faqs' => [
                ['How do I resize a photo for an online job application?', 'Many Bangladeshi job forms ask for 300×300 pixels for the photo and 300×80 for the signature. Turn off the aspect lock, enter the exact size, and use quality 80–90 to stay under the size limit.'],
                ['Will resizing reduce quality?', 'Making an image smaller keeps it sharp. Making it much larger than the original can look blurry, because no new detail can be created.'],
                ['Can I resize many images at once?', 'Yes. Drop several images and they are all resized with the same settings.'],
            ],
        ],

        'image-converter' => [
            'name' => 'Image Converter (JPG, PNG, WebP)',
            'short' => 'Convert images between JPG, PNG and WebP in bulk — right in your browser.',
            'title' => 'Image Converter — Convert JPG to PNG, PNG to JPG, WebP to JPG',
            'description' => 'Convert images between JPG, PNG and WebP for free: PNG to JPG, JPG to PNG, WebP to JPG/PNG and JPG/PNG to WebP. Batch conversion with ZIP download, no upload.',
            'keywords' => 'image converter, png to jpg, jpg to png, webp to jpg, jpg to webp, webp to png, convert image format',
            'category' => 'image',
            'glyph' => '⇄',
            'accent' => ['#ff9f43', '#ff65d8'],
            'partial' => 'image-tool',
            'mode' => 'convert',
            'script' => 'image-tool',
            'vendor' => ['/vendor/jszip/jszip.min.js'],
            'steps' => [
                'Drop your images into the box.',
                'Pick the output format: JPG, PNG or WebP.',
                'Download the converted files individually or as a ZIP.',
            ],
            'faqs' => [
                ['What happens to transparency when converting to JPG?', 'JPG has no transparency, so transparent areas are filled with the background colour you choose (white by default).'],
                ['Which format should I use for websites?', 'WebP gives the smallest files at the same quality and is supported by all modern browsers. Use JPG for maximum compatibility and PNG when you need lossless graphics.'],
                ['Can it open HEIC photos from iPhone?', 'Only browsers that support HEIC (Safari) can read it. On other browsers, export the photo as JPG first.'],
            ],
        ],

        'merge-pdf' => [
            'name' => 'Merge PDF',
            'short' => 'Combine multiple PDF files into one, in the order you choose.',
            'title' => 'Merge PDF — Combine PDF Files Online for Free (No Upload)',
            'description' => 'Merge PDF files online for free. Combine several PDFs into one document, reorder them before merging, and download instantly. Your files are processed in your browser and never uploaded.',
            'keywords' => 'merge pdf, combine pdf, join pdf files, pdf merger online, merge pdf free',
            'category' => 'pdf',
            'glyph' => 'PDF',
            'accent' => ['#ff5e7a', '#9c63ff'],
            'vendor' => ['/vendor/pdf-lib/pdf-lib.min.js', '/js/tools/pdf-common.js'],
            'steps' => [
                'Add two or more PDF files.',
                'Use the arrows to put them in the right order.',
                'Click Merge PDF and download the combined file.',
            ],
            'faqs' => [
                ['Is there a file size limit?', 'There is no fixed limit — it depends on your device’s memory. Most phones and computers handle well over 100 MB in total.'],
                ['Can it merge password-protected PDFs?', 'PDFs that require a password to open cannot be merged. Remove the password first.'],
                ['Are my files private?', 'Yes. Merging runs entirely in your browser; nothing is uploaded to a server.'],
            ],
        ],

        'split-pdf' => [
            'name' => 'Split PDF',
            'short' => 'Extract pages or split a PDF into separate files by page ranges.',
            'title' => 'Split PDF — Extract Pages from PDF Online for Free',
            'description' => 'Split PDF files online for free. Extract selected pages into a new PDF, or split every page or page range into separate files downloaded as a ZIP. Private — runs in your browser.',
            'keywords' => 'split pdf, extract pdf pages, separate pdf pages, pdf splitter, remove pages from pdf',
            'category' => 'pdf',
            'glyph' => '✂',
            'accent' => ['#9c63ff', '#ff65d8'],
            'vendor' => ['/vendor/pdf-lib/pdf-lib.min.js', '/vendor/jszip/jszip.min.js', '/js/tools/pdf-common.js'],
            'steps' => [
                'Choose a PDF file.',
                'Type the pages you want, like 1-3, 5, 8-10.',
                'Extract them into one PDF, or split each range or page into separate files.',
            ],
            'faqs' => [
                ['How do I write page ranges?', 'Separate pages and ranges with commas: 1-3, 5, 8-10. Use “odd” or “even” to pick every other page.'],
                ['How do I remove a page from a PDF?', 'Extract every page except the one you want to remove. For a 10-page PDF without page 4, enter 1-3, 5-10.'],
                ['Are my files uploaded?', 'No. Everything happens in your browser.'],
            ],
        ],

        'images-to-pdf' => [
            'name' => 'JPG to PDF (Images to PDF)',
            'short' => 'Turn photos and scans into a single PDF — A4, Letter or original size.',
            'title' => 'JPG to PDF Converter — Convert Images & Photos to PDF Online',
            'description' => 'Convert JPG, PNG and WebP images to PDF for free. Combine multiple photos or scanned documents into one PDF with A4, Letter or fit-to-image pages and adjustable margins. No upload, no watermark.',
            'keywords' => 'jpg to pdf, image to pdf, photo to pdf, png to pdf, convert images to pdf, scan to pdf',
            'category' => 'pdf',
            'glyph' => '⎙',
            'accent' => ['#ff9f43', '#ff5e7a'],
            'vendor' => ['/vendor/pdf-lib/pdf-lib.min.js', '/js/tools/pdf-common.js'],
            'steps' => [
                'Add your images — photos, scans or screenshots.',
                'Reorder them and choose page size, orientation and margin.',
                'Click Create PDF and download it.',
            ],
            'faqs' => [
                ['Will the PDF have a watermark?', 'No. The PDF contains only your images.'],
                ['Which page size should I choose?', 'Use A4 for documents and printing in Bangladesh and most countries, Letter for the USA, and “Fit to image” to keep each photo at its own size.'],
                ['Is image quality reduced?', 'JPG and PNG images are embedded at their original quality. Other formats are converted to high-quality JPG first.'],
            ],
        ],

        'qr-code-generator' => [
            'name' => 'QR Code Generator',
            'short' => 'Make QR codes for links, WiFi, WhatsApp, contacts and more — PNG or SVG.',
            'title' => 'QR Code Generator — Free QR for URL, WiFi, WhatsApp & vCard',
            'description' => 'Create free QR codes for websites, WiFi passwords, WhatsApp chats, phone numbers, email and contact cards (vCard). Custom colours, size and error correction. Download PNG or SVG — no sign-up, no expiry.',
            'keywords' => 'qr code generator, free qr code, wifi qr code, whatsapp qr code, vcard qr code, qr code maker, qr code svg',
            'category' => 'developer',
            'glyph' => '▦',
            'accent' => ['#c8ff53', '#9c63ff'],
            'vendor' => ['/vendor/qrcode-generator/qrcode.js'],
            'steps' => [
                'Pick what the QR code should do: open a link, join WiFi, start a WhatsApp chat, save a contact and more.',
                'Fill in the details and adjust colours and size.',
                'Download as PNG for sharing or SVG for print.',
            ],
            'faqs' => [
                ['Do these QR codes expire?', 'No. They are static QR codes — the data is stored in the code itself, so they work forever and don’t depend on any server.'],
                ['What is error correction?', 'It lets a QR code still scan when part of it is damaged or covered. Use H (30%) if you plan to put a logo on top, M for everyday use.'],
                ['Can I print the QR code?', 'Yes. Download the SVG version for print — it stays perfectly sharp at any size. Keep enough contrast between the colours.'],
            ],
        ],

        'video-to-mp3' => [
            'name' => 'Video to MP3 Converter',
            'short' => 'Extract the audio from your own video files as MP3 — no upload.',
            'title' => 'Video to MP3 Converter — Extract Audio from MP4 Online (No Upload)',
            'description' => 'Convert your own video files (MP4, WebM, MOV) to MP3 audio in your browser. Choose bitrate, trim the start and end, and download. Files are never uploaded.',
            'keywords' => 'video to mp3, mp4 to mp3, extract audio from video, convert video to audio, mp4 to mp3 converter offline',
            'category' => 'media',
            'glyph' => '♪',
            'accent' => ['#ff65d8', '#9c63ff'],
            'steps' => [
                'Choose a video or audio file from your device.',
                'Pick the MP3 quality and, if you like, trim the start and end.',
                'Click Convert to MP3 and download the audio.',
            ],
            'faqs' => [
                ['Which video formats work?', 'MP4, WebM, MOV (H.264/AAC) and most audio files work in Chrome, Edge and Firefox. Some formats like MKV with unusual audio codecs may not be supported by the browser.'],
                ['Is there a length limit?', 'Conversion uses your device’s memory. Videos up to about an hour work well on most computers; phones handle shorter clips.'],
                ['Can I convert YouTube or Facebook videos?', 'This tool only converts files you already have on your device, such as your own recordings. Downloading videos from other platforms usually breaks their terms of service.'],
            ],
        ],

        'age-calculator' => [
            'name' => 'Age Calculator (বয়স ক্যালকুলেটর)',
            'short' => 'Exact age in years, months and days — plus next birthday countdown.',
            'title' => 'Age Calculator — বয়স ক্যালকুলেটর | Calculate Exact Age by Date of Birth',
            'description' => 'Calculate your exact age in years, months and days from your date of birth. See total days, weeks and hours, the weekday you were born, and a countdown to your next birthday — in English and Bangla.',
            'keywords' => 'age calculator, বয়স ক্যালকুলেটর, calculate age, age calculator by date of birth, boyos calculator, how old am i, age on date',
            'category' => 'calculator',
            'vendor' => ['/js/tools/bn-cal.js'],
            'glyph' => '⌛',
            'accent' => ['#53e8ff', '#c8ff53'],
            'steps' => [
                'Choose your date of birth — day, month and year — or tap the calendar icon.',
                'Leave “Age at the date of” as today, or set a specific date such as a job application deadline.',
                'Press Calculate age to see your exact age in years, months and days, plus weeks, hours, minutes, seconds and your next birthday.',
            ],
            'faqs' => [
                ['How do I check age on a specific date for a job circular?', 'Set “Age at the date of” to the date mentioned in the circular (often the application deadline). The result shows your exact age on that day, which is what most Bangladeshi job circulars use.'],
                ['How is the age calculated?', 'Full years and months are counted on the calendar first, then the remaining days — the same way people normally state their age.'],
                ['What if I was born on 29 February?', 'In non-leap years your birthday is counted on 28 February.'],
            ],
        ],

        'json-formatter' => [
            'name' => 'JSON Formatter & Validator',
            'short' => 'Beautify, minify and validate JSON with exact error positions.',
            'title' => 'JSON Formatter & Validator Online — Beautify, Minify, Validate',
            'description' => 'Free online JSON formatter and validator. Beautify or minify JSON, sort keys, and see the exact line and column of syntax errors. Runs in your browser — nothing is uploaded.',
            'keywords' => 'json formatter, json validator, json beautifier, json minify, format json online, json pretty print',
            'category' => 'developer',
            'glyph' => '{ }',
            'accent' => ['#53e8ff', '#9c63ff'],
            'steps' => [
                'Paste JSON into the input box or load the sample.',
                'Choose Beautify or Minify, and pick 2 spaces, 4 spaces or tabs.',
                'Fix any error using the line and column shown, then copy or download the result.',
            ],
            'faqs' => [
                ['Is my JSON sent to a server?', 'No. Formatting and validation run entirely in your browser with JavaScript, so private API responses and config files never leave your device.'],
                ['Why does my JSON fail validation?', 'The most common causes are trailing commas, single quotes instead of double quotes, unquoted keys and comments. The validator shows the line and column where parsing stopped.'],
                ['What does "Sort keys" do?', 'It orders object keys alphabetically at every level, which makes two JSON documents much easier to compare.'],
            ],
        ],

        'number-to-words-bangla' => [
            'name' => 'Number to Words — Bangla & English (Taka in Words)',
            'short' => 'Convert amounts to Bangla and English words with lakh/crore, for cheques and invoices.',
            'title' => 'Number to Words in Bangla & English — Taka in Words Converter',
            'description' => 'Convert any number or amount to words in Bangla (বাংলা) and English using the Bangladeshi lakh and crore system. Perfect for cheques, invoices and money receipts. Also converts English digits to Bangla digits.',
            'keywords' => 'taka in words, number to words bangla, টাকা কথায়, সংখ্যা থেকে কথায়, amount in words bangladesh, bangla number converter, cheque amount in words',
            'category' => 'bangla',
            'glyph' => '৳',
            'accent' => ['#c8ff53', '#2ee59d'],
            'steps' => [
                'Type an amount, for example 125050.75.',
                'Choose the Bangladeshi (lakh/crore) or international (million) system and whether to add Taka and Poisha.',
                'Copy the English words, Bangla words or Bangla digits.',
            ],
            'faqs' => [
                ['How do you write 1,50,000 taka in words?', 'One lakh fifty thousand taka only — in Bangla: এক লক্ষ পঞ্চাশ হাজার টাকা মাত্র.'],
                ['Does it support decimals (poisha)?', 'Yes. The part after the decimal point is converted as poisha, for example 10.50 becomes "Ten taka and fifty poisha only".'],
                ['What is the difference between lakh/crore and million?', 'Bangladesh and India group numbers as thousand, lakh (1,00,000) and crore (1,00,00,000). The international system uses thousand, million and billion. You can switch between both.'],
            ],
        ],

        'meta-tag-generator' => [
            'name' => 'Meta Tag & Open Graph Generator',
            'short' => 'Generate SEO, Open Graph and Twitter tags with live Google and social previews.',
            'title' => 'Meta Tag Generator — SEO, Open Graph & Twitter Card Tags',
            'description' => 'Free meta tag generator with live Google search and social share previews. Create title, description, canonical, Open Graph and Twitter Card tags and copy ready-to-paste HTML.',
            'keywords' => 'meta tag generator, open graph generator, twitter card generator, seo meta tags, og tags, meta description length',
            'category' => 'seo',
            'glyph' => '</>',
            'accent' => ['#ff65d8', '#ff9f43'],
            'steps' => [
                'Fill in the page title, description, URL and share image.',
                'Watch the Google result and social card previews update, and keep the counters in the green.',
                'Copy the generated HTML into the <head> of your page.',
            ],
            'faqs' => [
                ['How long should a meta title be?', 'Aim for about 50–60 characters. Google truncates titles by pixel width, so very long titles get cut off with an ellipsis.'],
                ['How long should a meta description be?', 'Around 120–160 characters works well. Google may rewrite it, but a clear, specific description improves click-through rate.'],
                ['What image size is best for Open Graph?', '1200 × 630 pixels (1.91:1) is the safest size for Facebook, LinkedIn, X/Twitter and WhatsApp previews.'],
            ],
        ],

        'password-generator' => [
            'name' => 'Strong Password Generator',
            'short' => 'Cryptographically secure passwords with a real entropy-based strength meter.',
            'title' => 'Strong Password Generator — Secure Random Passwords',
            'description' => 'Generate strong, random passwords using your browser\'s cryptographically secure generator. Choose length and character sets, exclude look-alike characters, and see the strength in bits of entropy.',
            'keywords' => 'password generator, strong password generator, random password, secure password, password strength',
            'category' => 'security',
            'glyph' => '***',
            'accent' => ['#9c63ff', '#ff65d8'],
            'steps' => [
                'Choose the length and which character types to include.',
                'Optionally exclude look-alike characters such as O, 0, l and 1.',
                'Copy a password — new ones are generated instantly whenever you change a setting.',
            ],
            'faqs' => [
                ['Are these passwords stored anywhere?', 'No. Passwords are generated in your browser with crypto.getRandomValues and are never sent or saved.'],
                ['How long should a password be?', 'At least 14–16 characters for important accounts. Length adds more strength than complexity, so a longer password is the easiest win.'],
                ['What does entropy mean?', 'Entropy measures how hard a password is to guess, in bits. Each extra bit doubles the guesses needed; 80+ bits is very strong.'],
            ],
        ],

        'base64-encoder-decoder' => [
            'name' => 'Base64 Encoder & Decoder',
            'short' => 'Encode or decode Base64 with full Unicode, URL-safe mode and file to data URI.',
            'title' => 'Base64 Encode & Decode Online — Text, URL-safe, File to Data URI',
            'description' => 'Encode text to Base64 or decode Base64 to text with full UTF-8 support (including Bangla and emoji). URL-safe mode and file to Base64 data URI conversion. Runs locally in your browser.',
            'keywords' => 'base64 encode, base64 decode, base64 converter, image to base64, base64 url safe, data uri generator',
            'category' => 'developer',
            'glyph' => 'b64',
            'accent' => ['#4d8bff', '#53e8ff'],
            'steps' => [
                'Type or paste text, or choose a file.',
                'Click Encode or Decode; turn on URL-safe for tokens and URLs.',
                'Copy the output or the ready-made data URI.',
            ],
            'faqs' => [
                ['Is Base64 encryption?', 'No. Base64 is an encoding, not encryption — anyone can decode it. Never use it to hide passwords or secrets.'],
                ['What is URL-safe Base64?', 'It replaces + with - and / with _ and usually drops the = padding, so the value can be used in URLs, file names and JWT tokens.'],
                ['Does it work with Bangla text and emoji?', 'Yes. Text is converted to UTF-8 bytes before encoding, so any Unicode text round-trips correctly.'],
            ],
        ],

        'word-counter' => [
            'name' => 'Word & Character Counter',
            'short' => 'Count words, characters, sentences and reading time — works with Bangla too.',
            'title' => 'Word Counter & Character Counter — Bangla and English',
            'description' => 'Free word counter and character counter that works with English and Bangla. See words, characters with and without spaces, sentences, paragraphs, reading time, speaking time and top keywords.',
            'keywords' => 'word counter, character counter, bangla word counter, count words online, reading time calculator, keyword density',
            'category' => 'writing',
            'glyph' => 'Aa',
            'accent' => ['#ff9f43', '#ffd84d'],
            'steps' => [
                'Type or paste your text.',
                'Read the live counts, reading time and speaking time.',
                'Check the top keywords to avoid repeating the same words too often.',
            ],
            'faqs' => [
                ['Does it count Bangla words correctly?', 'Yes. It uses the browser\'s Unicode word segmentation, so Bangla, English and mixed text are all counted properly.'],
                ['How is reading time calculated?', 'Reading time assumes about 238 words per minute and speaking time about 150 words per minute — common averages for adult readers and presenters.'],
                ['Is my text saved?', 'Your text stays in your browser. Nothing is uploaded or stored on a server.'],
            ],
        ],

    ],
];
