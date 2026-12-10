import { useEffect, useRef, useState } from "react";
import {
    FiArrowLeft,
    FiArrowRight,
    FiArrowUpRight,
    FiCheck,
    FiChevronLeft,
    FiChevronRight,
    FiCode,
    FiGithub,
    FiLayers,
    FiLock,
    FiZap,
    FiX,
} from "react-icons/fi";
import { TechnologyIcon } from "./TechnologyIcon";

const projects = [
    {
        slug: "property-booking-manager",
        number: "01",
        category: "Featured case study / Full-stack",
        title: "Property Booking Manager",
        headline:
            "A booking workflow where the database—not just the interface—protects the data.",
        summary:
            "A property-management application for accommodation operators to organise properties, guest records and reservations in one authenticated workspace.",
        image: "/assets/promanage.avif",
        imageAlt: "Property Booking Manager application dashboard",
        screenshots: [
            {
                src: "https://raw.githubusercontent.com/gox1997/property-booking-manager/main/docs/assets/screenshots/dashboard.png",
                alt: "Property Booking Manager dashboard with management overview",
                title: "Dashboard",
                detail: "At-a-glance overview of the property and booking workspace.",
            },
            {
                src: "https://raw.githubusercontent.com/gox1997/property-booking-manager/main/docs/assets/screenshots/properties.png",
                alt: "Property Booking Manager properties management screen",
                title: "Property management",
                detail: "Property records that provide the context for each reservation.",
            },
            {
                src: "https://raw.githubusercontent.com/gox1997/property-booking-manager/main/docs/assets/screenshots/bookings.png",
                alt: "Property Booking Manager bookings management screen",
                title: "Booking management",
                detail: "Reservation records connected to their property and guest.",
            },
        ],
        live: "https://property-booking-manager.vercel.app/",
        repo: "https://github.com/gox1997/property-booking-manager",
        stack: [
            "Next.js 16",
            "React 19",
            "TypeScript",
            "Supabase Auth",
            "PostgreSQL",
            "Zod",
            "Vitest",
            "Tailwind CSS 4",
        ],
        role: "Product design and implementation",
        scope: "Authenticated full-stack application",
        platform: "Web application",
        overview: [
            "Property management involves several connected records. A reservation belongs to a property and a guest; its dates must be valid; its owner must be allowed to see and change it; and two active reservations must not occupy the same property at overlapping times.",
            "I built this project around those relationships rather than treating it as a set of disconnected CRUD screens. The dashboard brings property records, a guest directory and booking management into one workflow, while the server and database enforce the rules that keep the records consistent.",
        ],
        workflow: [
            "Authenticate the user",
            "Load owner-scoped records",
            "Validate the requested change",
            "Enforce database constraints",
            "Refresh the manager view",
        ],
        architecture: [
            {
                icon: "layers",
                title: "Presentation and routing",
                body: "Next.js App Router renders the manager experience. Server Components load data for the current user, while the application shell provides the dashboard navigation and responsive workspace.",
            },
            {
                icon: "code",
                title: "Mutation boundary",
                body: "Server Actions handle property, guest and booking changes. Inputs are parsed with Zod before the action obtains an authenticated Supabase client and performs a database operation.",
            },
            {
                icon: "lock",
                title: "Identity and access",
                body: "Supabase Auth handles email/password and Google OAuth. The SSR cookie flow is refreshed through the Next.js proxy; the OAuth callback exchanges the PKCE code. Protected actions verify the user, and PostgreSQL RLS applies owner-level access rules.",
            },
            {
                icon: "zap",
                title: "Data integrity",
                body: "PostgreSQL stores the relational records and enforces ownership relationships, valid values and booking-date exclusion. Critical invariants remain protected even if a request bypasses the intended UI flow.",
            },
        ],
        data: [
            {
                name: "Properties",
                detail: "Accommodation records, including name, address, short code, nightly rate and guest capacity.",
            },
            {
                name: "Guests",
                detail: "Guest directory entries with contact information and optional nationality or document details.",
            },
            {
                name: "Bookings",
                detail: "Reservations connecting a property and guest, with check-in/check-out dates, status, total price and optional notes.",
            },
        ],
        decisions: [
            {
                title: "RLS is the data-access boundary",
                context:
                    "Hiding records in the interface is not authorization. A user could still attempt a direct request.",
                decision:
                    "Enable Row-Level Security on the application tables and scope policies to auth.uid() = user_id. Server Actions also verify the signed-in user before mutations.",
                result: "Ownership is enforced by PostgreSQL rather than depending on the browser to behave correctly.",
            },
            {
                title: "The database closes the double-booking race",
                context:
                    "An availability query followed by an insert is a check-then-insert sequence. Two concurrent requests could both see an available date range.",
                decision:
                    "Keep an early overlap query for a clear user-facing error, but use a PostgreSQL GiST exclusion constraint over property_id and daterange(check_in, check_out, '[)') as the authoritative guard.",
                result: "The database rejects overlapping active reservations, including concurrent attempts. Cancelled bookings are excluded, so cancelling releases the dates.",
            },
            {
                title: "Bookings reference records owned by the same user",
                context:
                    "A valid property ID and a valid guest ID are not sufficient if they belong to different accounts.",
                decision:
                    "Use composite foreign keys that include user_id when a booking references its property and guest.",
                result: "The relational model prevents cross-owner associations in addition to the RLS policies.",
            },
            {
                title: "The server calculates the booking total",
                context:
                    "A browser-submitted price can be changed before the request reaches the server.",
                decision:
                    "Read the property's nightly rate and calculate the total from the validated dates on the server.",
                result: "The persisted total is derived from trusted application data, not a client-provided amount.",
            },
        ],
        verification: [
            "The checked-in Vitest suite includes a unit test for the date-overlap helper.",
            "The GitHub Actions workflow is configured to run ESLint, TypeScript checking, Vitest and a production build on pushes and pull requests targeting main.",
            "The repository includes versioned SQL migrations for the application schema, Row-Level Security policies and booking-overlap exclusion constraint.",
        ],
        verificationEvidence: [
            {
                label: "Unit test",
                title: "Date-overlap logic",
                detail: "A focused Vitest test exercises the helper used to detect conflicting booking date ranges.",
                href: "https://github.com/gox1997/property-booking-manager/tree/main/lib/helpers",
                link: "Inspect helper and tests",
            },
            {
                label: "Continuous integration",
                title: "Automated quality pipeline",
                detail: "The checked-in workflow defines lint, TypeScript, unit-test and production-build jobs for pull requests and pushes to main.",
                href: "https://github.com/gox1997/property-booking-manager/blob/main/.github/workflows/ci.yml",
                link: "View CI workflow",
            },
            {
                label: "Database safeguards",
                title: "Schema and integrity migrations",
                detail: "Versioned SQL migrations define owner-scoped RLS policies, relational constraints and the booking date-overlap guard.",
                href: "https://github.com/gox1997/property-booking-manager/tree/main/supabase/migrations",
                link: "Review SQL migrations",
            },
        ],
        boundaries: [
            "This is an independently developed portfolio project, not a commercially operated property-management service.",
            "The checked-in migrations define the access policies, but that is not the same as an independent penetration test or security certification.",
            "A production launch would require a dedicated cross-account security test plan, operational monitoring, backup/recovery procedures and further product validation.",
        ],
        learning:
            "The most important lesson was to separate helpful interface feedback from guarantees the system must uphold. A preliminary availability query makes the interaction clearer, but only the database constraint can close the concurrency gap. The same principle applies to authorization: UI state can improve the experience, but RLS and server-side identity checks must enforce access.",
    },
    {
        slug: "chat-application",
        number: "02",
        category: "Project breakdown / Real-time interaction",
        title: "Chat App",
        headline:
            "A small real-time messaging experience built around live room events.",
        summary:
            "A browser-based chat application where visitors join a shared room, receive a generated identity and exchange messages through Scaledrone.",
        image: "/assets/scaledrone.avif",
        imageAlt: "Scaledrone chat application interface",
        live: "https://chat-app-scaledrone-six.vercel.app/",
        repo: "https://github.com/gox1997/chat-app-scaledrone",
        stack: ["Next.js 14", "React 18", "Scaledrone", "CSS Modules"],
        role: "Independent frontend implementation",
        scope: "Real-time browser prototype",
        platform: "Next.js Pages Router",
        overview: [
            "A chat interface is a useful way to explore a different kind of frontend state: messages and room membership can change at any moment, without the current user navigating or refreshing the page.",
            "This project connects a Next.js page to Scaledrone. Each visitor receives a generated display name and colour, subscribes to a shared observable room, sees the current member list and publishes messages that are delivered to connected clients.",
        ],
        workflow: [
            "Create a visitor identity",
            "Connect to Scaledrone",
            "Subscribe to the shared room",
            "Receive messages and member events",
            "Publish a message",
        ],
        architecture: [
            {
                icon: "layers",
                title: "Next.js page",
                body: "The Pages Router serves the chat screen. React state holds the current visitor, visible messages and active room members.",
            },
            {
                icon: "zap",
                title: "Realtime transport",
                body: "The browser loads the Scaledrone client, connects to the configured channel and subscribes to the observable-room room. Incoming message and membership events update the interface.",
            },
            {
                icon: "code",
                title: "Message composition",
                body: "A controlled input captures the message text. Submitting publishes it to the room, after which the same realtime subscription delivers it to connected clients.",
            },
            {
                icon: "layers",
                title: "Live room presence",
                body: "Member events populate the participant list. Each visitor's generated username and colour are shared as client data and used to distinguish messages.",
            },
        ],
        decisions: [
            {
                title: "Use refs for the latest event state",
                context:
                    "Realtime callbacks can outlive the render in which they were registered. Reading state captured by an old closure risks building updates from stale arrays.",
                decision:
                    "Keep refs synchronised with the latest messages, members and current visitor, then read those refs inside Scaledrone event handlers.",
                result: "Incoming events can append to the current state rather than relying on an outdated render snapshot.",
            },
            {
                title: "Keep identity lightweight for the prototype",
                context:
                    "The goal was to explore live messaging rather than build a full account system.",
                decision:
                    "Generate an adjective/noun username and a colour for each browser visitor.",
                result: "Visitors can join and distinguish one another without a registration flow. The trade-off is that identities are temporary and not verified.",
            },
            {
                title: "Use a shared observable room",
                context:
                    "A minimal chat experience needs a common destination for message publication and subscription.",
                decision:
                    "Use one Scaledrone room name for all connected visitors in this prototype.",
                result: "Multiple browser tabs can exchange messages through the same room, but there are no private conversations or room-level access controls.",
            },
        ],
        boundaries: [
            "Messages are delivered through the realtime room; the project does not implement a durable message database or conversation history.",
            "There is no account authentication, verified identity, moderation workflow, message reporting or private-room permission model.",
            "The shared room is a learning prototype, not a production-ready communications platform.",
        ],
        learning:
            "This project helped me understand event-driven UI updates and the difference between state changes initiated by the current user and events arriving from an external realtime service. It also made the limits of a prototype explicit: live delivery is only one part of a production chat system; persistence, identity, abuse prevention and access control are separate engineering concerns.",
    },
    {
        slug: "e-commerce-interface",
        number: "03",
        category: "Project breakdown / Frontend application",
        title: "E-commerce Interface",
        headline:
            "A storefront prototype that connects product discovery to a complete client-side shopping flow.",
        summary:
            "A responsive React storefront with catalogue search and filtering, favourites, cart management, multi-step checkout and local order history.",
        image: "/assets/shop-screenshot.avif",
        imageAlt: "E-commerce storefront project screenshot",
        live: "https://ecommerce-app-virid-two.vercel.app/",
        repo: "https://github.com/gox1997/ecommerce-app",
        stack: [
            "React 19",
            "Vite",
            "React Router",
            "Tailwind CSS",
            "Context API",
            "localStorage",
        ],
        role: "Independent frontend implementation",
        scope: "Multi-route shopping experience",
        platform: "Single-page application",
        overview: [
            "The goal was to build a storefront that feels like a connected shopping journey rather than a static product gallery. A visitor can browse a catalogue, search and filter products, open product details, save favourites, update a cart and move through a multi-step checkout interface.",
            "The project is intentionally frontend-focused. Product data is local to the application, and cart, favourites and order history are persisted in the browser rather than sent to a commerce backend.",
        ],
        workflow: [
            "Discover products",
            "Filter and inspect an item",
            "Save favourites or add to cart",
            "Complete checkout steps",
            "Review the local order history",
        ],
        architecture: [
            {
                icon: "layers",
                title: "Route-based application",
                body: "React Router maps the storefront, cart, product details, checkout, order-success and order-history screens. Page components are lazy-loaded inside a shared Suspense boundary.",
            },
            {
                icon: "code",
                title: "Shared shopping state",
                body: "A Cart Context exposes cart and favourites state plus actions such as add, remove, update quantity and toggle favourite. Components consume the same state through a useCart hook.",
            },
            {
                icon: "zap",
                title: "Persisted browser state",
                body: "Effects synchronise cart and favourites to localStorage. The order flow also writes completed demo orders to localStorage so the history page can display them after navigation or refresh.",
            },
            {
                icon: "layers",
                title: "Reusable interface components",
                body: "Product cards, filters, search, buttons, loading states and notifications are separated into components to keep page-level code focused on composition.",
            },
        ],
        decisions: [
            {
                title: "Centralise state that spans routes",
                context:
                    "Cart and favourites are needed by multiple screens, including the navbar, product catalogue and cart page.",
                decision:
                    "Use a Context provider with stable callbacks and a memoised provider value.",
                result: "The shopping state has one shared source of truth instead of being duplicated across routes.",
            },
            {
                title: "Persist the demo experience in the browser",
                context:
                    "The project is a frontend portfolio build and does not have a commerce backend.",
                decision:
                    "Store cart, favourites and order history in localStorage.",
                result: "The demo survives refreshes without a server, while the boundary remains clear: this is browser persistence, not account-synchronised or server-backed commerce data.",
            },
            {
                title: "Model checkout as explicit steps",
                context:
                    "Shipping, payment and review collect different information and should not overwhelm one long form.",
                decision:
                    "Split the checkout into three steps with step-specific validation and a final review.",
                result: "The interaction is easier to follow, and users can move through the flow in a defined order.",
            },
        ],
        boundaries: [
            "The checkout is a simulation. It does not connect to a payment processor, tokenise card details or create a real order with a backend. The current demo serialises the checkout form object into its local order record, so card-like fields can be present in browser storage. Never enter real payment details; a production implementation must remove those fields from persistence and use a PCI-compliant payment provider.",
            "Order history is stored in the current browser's localStorage; it is not shared across devices or accounts.",
            "The payment form is for demonstrating interface flow only. Users should never enter real payment-card information.",
        ],
        learning:
            "This project strengthened my understanding of shared state across routes, persistence and multi-step interaction design. It also reinforced the importance of describing a feature by its real system boundary: a convincing checkout interface is not the same thing as a secure payment integration or a production commerce backend.",
    },
    {
        slug: "weather-dashboard",
        number: "04",
        category: "Project breakdown / API integration",
        title: "Weather Dashboard",
        headline:
            "An API-driven dashboard that turns a city search into current conditions and a forecast.",
        summary:
            "A React weather application with city lookup, current weather details, a five-day forecast and quick access to recent searches.",
        image: "/assets/weather-app_screenshot.avif",
        imageAlt: "Weather dashboard project screenshot",
        live: "https://weather-app-git-main-goranskaljac97gmailcoms-projects.vercel.app/",
        repo: "https://github.com/gox1997/weather-app",
        stack: [
            "React 19",
            "Vite",
            "JavaScript",
            "Tailwind CSS",
            "OpenWeather API",
        ],
        role: "Independent frontend implementation",
        scope: "External API integration",
        platform: "Single-page application",
        overview: [
            "Weather data is useful only when the interface makes it quick to retrieve and easy to scan. This application lets a visitor search for a city and view current conditions alongside a five-day forecast.",
            "The interface also keeps the five most recent searches in local browser storage, so a visitor can return to a previously searched city without typing it again.",
        ],
        workflow: [
            "Enter a city",
            "Request current conditions and forecast",
            "Handle loading or error state",
            "Display weather information",
            "Save the city to recent searches",
        ],
        architecture: [
            {
                icon: "layers",
                title: "React component composition",
                body: "The main App component coordinates search state, weather data, loading and errors, then composes focused components for the header, search, current conditions, forecast and recent searches.",
            },
            {
                icon: "zap",
                title: "Parallel API requests",
                body: "The search function requests current weather and forecast data with Promise.all, allowing both endpoints to be fetched concurrently.",
            },
            {
                icon: "code",
                title: "Explicit request states",
                body: "A search clears stale weather data, enters a loading state, handles API errors and then renders the new response. The interface distinguishes loading, error, recent-search and successful-result states.",
            },
            {
                icon: "layers",
                title: "Recent-search persistence",
                body: "The last five city names are stored in localStorage, de-duplicated case-insensitively and presented as quick-search buttons.",
            },
        ],
        decisions: [
            {
                title: "Fetch related data concurrently",
                context:
                    "The current conditions and forecast are separate API resources but are both needed for the result view.",
                decision:
                    "Use Promise.all to start both requests together rather than waiting for one request to finish before starting the next.",
                result: "The two network operations can progress concurrently, reducing avoidable serial waiting.",
            },
            {
                title: "Keep search history small and useful",
                context:
                    "A long history would add clutter without improving the common repeat-search task.",
                decision:
                    "Keep only the five most recent city names and move a repeated city to the top.",
                result: "Recent searches remain compact and predictable.",
            },
            {
                title: "Separate request feedback from result presentation",
                context:
                    "A search can be loading, fail, or return valid weather data.",
                decision:
                    "Track loading and error state separately from the weather and forecast payloads.",
                result: "The UI can present clear feedback instead of leaving stale results visible during a new request.",
            },
        ],
        boundaries: [
            "The app is a client-side project that calls the OpenWeather API directly from the browser.",
            "A Vite environment variable keeps the API key out of the Git repository, but Vite client-side variables are included in the browser bundle and are not secrets. A production deployment should use provider-side key restrictions or a server-side proxy if the credential must remain private.",
            "The forecast view selects one available forecast entry per local calendar date; it is a compact summary rather than a calculated daily high/low aggregation.",
        ],
        learning:
            "This project gave me hands-on experience coordinating asynchronous API calls, handling request lifecycle states and keeping a small amount of user convenience data between visits. It also taught me to distinguish configuration hygiene from actual secret management in browser-delivered applications.",
    },
];

const iconMap = { layers: FiLayers, code: FiCode, lock: FiLock, zap: FiZap };

function SectionHeading({ index, eyebrow, title, description }) {
    return (
        <div className="case-study-section-heading">
            <span className="case-study-index">{index}</span>
            <div>
                <p className="case-study-label">{eyebrow}</p>
                <h2>{title}</h2>
                {description && (
                    <p className="case-study-section-intro">{description}</p>
                )}
            </div>
        </div>
    );
}

function ProjectScreenshotGallery({ screenshots, projectTitle }) {
    const dialogRef = useRef(null);
    const triggerRef = useRef(null);
    const pointersRef = useRef(new Map());
    const gestureRef = useRef({
        mode: "idle",
        startX: 0,
        startY: 0,
        lastX: 0,
        lastY: 0,
        startDistance: 0,
        startScale: 1,
        startOffsetX: 0,
        startOffsetY: 0,
    });
    const [activeIndex, setActiveIndex] = useState(0);
    const [zoom, setZoom] = useState({ scale: 1, x: 0, y: 0 });
    const [magnifier, setMagnifier] = useState(null);
    const activeScreenshot = screenshots[activeIndex];

    const resetZoom = () => setZoom({ scale: 1, x: 0, y: 0 });

    const openViewer = (index, event) => {
        const dialog = dialogRef.current;
        if (!dialog || dialog.open) return;
        triggerRef.current = event.currentTarget;
        setActiveIndex(index);
        resetZoom();
        dialog.showModal();
    };

    const closeViewer = () => {
        if (dialogRef.current?.open) dialogRef.current.close();
        pointersRef.current.clear();
        setMagnifier(null);
        resetZoom();
    };

    const showPrevious = () => {
        setActiveIndex(
            (current) =>
                (current - 1 + screenshots.length) % screenshots.length,
        );
        pointersRef.current.clear();
        setMagnifier(null);
        resetZoom();
    };

    const showNext = () => {
        setActiveIndex((current) => (current + 1) % screenshots.length);
        pointersRef.current.clear();
        setMagnifier(null);
        resetZoom();
    };

    const distanceBetweenPointers = (points) => {
        const [first, second] = [...points.values()];
        return Math.hypot(second.x - first.x, second.y - first.y);
    };

    const handleImagePointerDown = (event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        event.currentTarget.setPointerCapture?.(event.pointerId);
        pointersRef.current.set(event.pointerId, {
            x: event.clientX,
            y: event.clientY,
        });
        const points = pointersRef.current;
        if (points.size === 2) {
            gestureRef.current = {
                ...gestureRef.current,
                mode: "pinch",
                startDistance: Math.max(1, distanceBetweenPointers(points)),
                startScale: zoom.scale,
                startOffsetX: zoom.x,
                startOffsetY: zoom.y,
            };
        } else if (points.size === 1) {
            gestureRef.current = {
                ...gestureRef.current,
                mode: "single",
                startX: event.clientX,
                startY: event.clientY,
                lastX: event.clientX,
                lastY: event.clientY,
                startOffsetX: zoom.x,
                startOffsetY: zoom.y,
            };
        }
    };

    const handleImagePointerMove = (event) => {
        if (!pointersRef.current.has(event.pointerId)) return;
        pointersRef.current.set(event.pointerId, {
            x: event.clientX,
            y: event.clientY,
        });
        const points = pointersRef.current;
        const gesture = gestureRef.current;

        if (points.size >= 2 && gesture.mode === "pinch") {
            const nextScale = Math.min(
                4,
                Math.max(
                    1,
                    (gesture.startScale * distanceBetweenPointers(points)) /
                        gesture.startDistance,
                ),
            );
            setZoom({
                scale: nextScale,
                x: gesture.startOffsetX,
                y: gesture.startOffsetY,
            });
            return;
        }

        if (points.size === 1 && gesture.mode === "single" && zoom.scale > 1) {
            const dx = event.clientX - gesture.startX;
            const dy = event.clientY - gesture.startY;
            setZoom({
                scale: zoom.scale,
                x: gesture.startOffsetX + dx,
                y: gesture.startOffsetY + dy,
            });
            gestureRef.current.lastX = event.clientX;
            gestureRef.current.lastY = event.clientY;
        }
    };

    const finishImagePointer = (event) => {
        const gesture = gestureRef.current;
        const hadMultiplePointers = pointersRef.current.size > 1;
        pointersRef.current.delete(event.pointerId);

        if (hadMultiplePointers) {
            gestureRef.current.mode = "idle";
            setZoom((current) =>
                current.scale < 1.08 ? { scale: 1, x: 0, y: 0 } : current,
            );
            return;
        }

        if (gesture.mode === "single" && zoom.scale <= 1.02) {
            const deltaX = event.clientX - gesture.startX;
            const deltaY = event.clientY - gesture.startY;
            if (
                Math.abs(deltaX) > 48 &&
                Math.abs(deltaX) > Math.abs(deltaY) * 1.2
            ) {
                if (deltaX < 0) showNext();
                else showPrevious();
            }
        }
        gestureRef.current.mode = "idle";
    };

    const handleMagnifierMove = (event) => {
        if (
            event.pointerType === "touch" ||
            window.matchMedia("(hover: none)").matches
        )
            return;
        const image = event.currentTarget;
        const bounds = image.getBoundingClientRect();
        const stage = image.closest(".project-screenshot-dialog-stage");
        const stageBounds = stage.getBoundingClientRect();
        const x = Math.min(
            bounds.width,
            Math.max(0, event.clientX - bounds.left),
        );
        const y = Math.min(
            bounds.height,
            Math.max(0, event.clientY - bounds.top),
        );
        const magnification = 2.2;
        const lensSize = 220;
        setMagnifier({
            left: event.clientX - stageBounds.left,
            top: event.clientY - stageBounds.top,
            backgroundPosition: `${lensSize / 2 - x * magnification}px ${lensSize / 2 - y * magnification}px`,
            backgroundSize: `${bounds.width * magnification}px ${bounds.height * magnification}px`,
        });
    };

    const hideMagnifier = () => setMagnifier(null);

    const handleImageDoubleClick = (event) => {
        if (zoom.scale > 1) {
            resetZoom();
            return;
        }
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - (bounds.left + bounds.width / 2);
        const y = event.clientY - (bounds.top + bounds.height / 2);
        setZoom({ scale: 2.4, x: -x * 1.4, y: -y * 1.4 });
    };

    const handleViewerKeyDown = (event) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            showPrevious();
        }
        if (event.key === "ArrowRight") {
            event.preventDefault();
            showNext();
        }
        if (event.key === "0" || event.key === "Escape") resetZoom();
    };

    return (
        <>
            <div className="project-screenshot-grid">
                {screenshots.map((shot, index) => (
                    <figure
                        className={`project-screenshot-card ${index === 0 ? "project-screenshot-featured" : ""}`}
                        key={shot.title}
                    >
                        <button
                            type="button"
                            className="project-screenshot-trigger"
                            onClick={(event) => openViewer(index, event)}
                            aria-label={`Enlarge screenshot: ${shot.title}`}
                            aria-haspopup="dialog"
                            aria-controls="project-screenshot-viewer"
                        >
                            <span className="project-screenshot-image">
                                <img
                                    src={shot.src}
                                    alt={shot.alt}
                                    loading="lazy"
                                    decoding="async"
                                />
                                <span
                                    className="project-screenshot-zoom"
                                    aria-hidden="true"
                                >
                                    View full size <FiArrowUpRight />
                                </span>
                            </span>
                        </button>
                        <figcaption>
                            <span className="project-screenshot-number">
                                0{index + 1}
                            </span>
                            <div>
                                <strong>{shot.title}</strong>
                                <p>{shot.detail}</p>
                            </div>
                        </figcaption>
                    </figure>
                ))}
            </div>

            <dialog
                id="project-screenshot-viewer"
                ref={dialogRef}
                className="project-screenshot-dialog"
                aria-label={`${projectTitle} screenshot viewer`}
                onKeyDown={handleViewerKeyDown}
                onClick={(event) => {
                    if (event.target === event.currentTarget) closeViewer();
                }}
                onCancel={(event) => {
                    event.preventDefault();
                    closeViewer();
                }}
                onClose={() => triggerRef.current?.focus()}
            >
                <div className="project-screenshot-dialog-shell">
                    <button
                        type="button"
                        className="project-screenshot-close"
                        onClick={closeViewer}
                        aria-label="Close image viewer"
                    >
                        <FiX aria-hidden="true" />
                    </button>
                    <div className="project-screenshot-dialog-stage">
                        <button
                            type="button"
                            className="project-screenshot-nav"
                            onClick={showPrevious}
                            aria-label="Previous screenshot"
                        >
                            <FiChevronLeft aria-hidden="true" />
                        </button>
                        <img
                            key={activeScreenshot.src}
                            src={activeScreenshot.src}
                            alt={activeScreenshot.alt}
                            draggable="false"
                            style={{
                                transform: `translate3d(${zoom.x}px, ${zoom.y}px, 0) scale(${zoom.scale})`,
                            }}
                            onPointerDown={handleImagePointerDown}
                            onPointerMove={handleImagePointerMove}
                            onPointerUp={finishImagePointer}
                            onPointerCancel={finishImagePointer}
                            onDoubleClick={handleImageDoubleClick}
                            onMouseMove={handleMagnifierMove}
                            onMouseLeave={hideMagnifier}
                            aria-label="Pinch to zoom, drag to pan, swipe to change screenshots, double-click to reset"
                        />
                        {magnifier && (
                            <span
                                className="project-screenshot-magnifier"
                                aria-hidden="true"
                                style={{
                                    left: magnifier.left,
                                    top: magnifier.top,
                                    backgroundImage: `url("${activeScreenshot.src}")`,
                                    backgroundPosition:
                                        magnifier.backgroundPosition,
                                    backgroundSize: magnifier.backgroundSize,
                                }}
                            />
                        )}
                        <button
                            type="button"
                            className="project-screenshot-nav"
                            onClick={showNext}
                            aria-label="Next screenshot"
                        >
                            <FiChevronRight aria-hidden="true" />
                        </button>
                    </div>
                    <span
                        className="project-screenshot-viewer-count"
                        aria-live="polite"
                        aria-atomic="true"
                    >
                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(screenshots.length).padStart(2, "0")}
                    </span>
                </div>
            </dialog>
        </>
    );
}

function ProjectDetail({ slug }) {
    const projectIndex = projects.findIndex((item) => item.slug === slug);
    const project = projects[projectIndex];

    useEffect(() => {
        if (!project) return undefined;
        const previousTitle = document.title;
        const description = document.querySelector('meta[name="description"]');
        const previousDescription = description?.getAttribute("content");
        const metadata = [
            ['meta[property="og:title"]', `${project.title} — Goran Škaljac`],
            ['meta[property="og:description"]', project.summary],
            [
                'meta[property="og:url"]',
                `https://portfolio-vite-dun.vercel.app/projects/${project.slug}`,
            ],
            [
                'meta[property="og:image"]',
                `https://portfolio-vite-dun.vercel.app${project.image}`,
            ],
            ['meta[property="og:image:alt"]', project.imageAlt],
            ['meta[name="twitter:title"]', `${project.title} — Goran Škaljac`],
            ['meta[name="twitter:description"]', project.summary],
            [
                'meta[name="twitter:image"]',
                `https://portfolio-vite-dun.vercel.app${project.image}`,
            ],
            [
                'link[rel="canonical"]',
                `https://portfolio-vite-dun.vercel.app/projects/${project.slug}`,
            ],
        ];
        const previousMetadata = metadata.map(([selector]) => {
            const element = document.querySelector(selector);
            return {
                element,
                content: element?.getAttribute(
                    selector.startsWith("link") ? "href" : "content",
                ),
            };
        });
        document.title = `${project.title} — Goran Škaljac`;
        description?.setAttribute("content", project.summary);
        metadata.forEach(([selector, value]) => {
            const element = document.querySelector(selector);
            if (!element) return;
            element.setAttribute(
                selector.startsWith("link") ? "href" : "content",
                value,
            );
        });
        return () => {
            document.title = previousTitle;
            if (description && previousDescription !== null)
                description.setAttribute("content", previousDescription);
            previousMetadata.forEach(({ element, content }) => {
                if (element && content !== null)
                    element.setAttribute(
                        element.tagName === "LINK" ? "href" : "content",
                        content,
                    );
            });
        };
    }, [project]);

    if (!project) {
        return (
            <main className="container-wide min-h-[70vh] py-32">
                <p className="case-study-label">404 / Project not found</p>
                <h1 className="mt-4 max-w-2xl font-[var(--display)] text-4xl font-bold text-[var(--ink)]">
                    This case study doesn&apos;t exist.
                </h1>
                <a
                    href="/#projects"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)]"
                >
                    <FiArrowLeft /> Back to selected work
                </a>
            </main>
        );
    }

    const previous =
        projects[(projectIndex + projects.length - 1) % projects.length];
    const next = projects[(projectIndex + 1) % projects.length];

    return (
        <main className="project-detail-page">
            <div className="container-wide">
                <div className="project-detail-topline">
                    <a href="/#projects" className="project-back-link">
                        <FiArrowLeft aria-hidden="true" /> Back to selected work
                    </a>
                    <span className="project-detail-counter">
                        {project.number} / 04
                    </span>
                </div>

                <header className="project-detail-hero">
                    <div className="project-detail-copy">
                        <p className="case-study-label">{project.category}</p>
                        <h1>
                            {project.title}
                            <span>.</span>
                        </h1>
                        <p className="project-detail-headline">
                            {project.headline}
                        </p>
                        <p className="project-detail-summary">
                            {project.summary}
                        </p>
                        <div className="project-detail-actions">
                            <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="button-primary"
                            >
                                View live project{" "}
                                <FiArrowUpRight aria-hidden="true" />
                            </a>
                            <a
                                href={project.repo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="button-secondary"
                            >
                                <FiGithub aria-hidden="true" /> View source
                            </a>
                        </div>
                    </div>
                    <figure className="project-detail-visual">
                        <div className="project-browser-bar" aria-hidden="true">
                            <span className="project-browser-dot" />
                            <span className="project-browser-dot" />
                            <span className="project-browser-dot" />
                            <span className="project-browser-label">
                                Project interface
                            </span>
                        </div>
                        <img src={project.image} alt={project.imageAlt} />
                    </figure>
                </header>

                <section
                    className="project-facts"
                    aria-label="Project overview"
                >
                    <div>
                        <span>My role</span>
                        <strong>{project.role}</strong>
                    </div>
                    <div>
                        <span>Project scope</span>
                        <strong>{project.scope}</strong>
                    </div>
                    <div>
                        <span>Application type</span>
                        <strong>{project.platform}</strong>
                    </div>
                </section>

                <section
                    className="project-stack"
                    aria-label="Technology stack"
                >
                    <div className="project-stack-heading">
                        <span className="case-study-label">Built with</span>
                        <span>
                            {project.stack.length} technologies and tools
                        </span>
                    </div>
                    <ul>
                        {project.stack.map((item) => (
                            <li key={item} className="technology-chip">
                                <TechnologyIcon
                                    name={item.replace(/\s+\d+$/, "")}
                                    className="technology-chip-icon"
                                />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                {project.screenshots && (
                    <section
                        id="screenshots"
                        className="project-screenshot-section"
                        aria-labelledby="project-screenshots-heading"
                    >
                        <div className="project-screenshot-heading">
                            <div>
                                <p className="case-study-label">
                                    Product evidence
                                </p>
                                <h2 id="project-screenshots-heading">
                                    The application, in context.
                                </h2>
                            </div>
                            <p>
                                Real screenshots from the deployed project—not
                                concept mockups.
                            </p>
                        </div>
                        <ProjectScreenshotGallery
                            screenshots={project.screenshots}
                            projectTitle={project.title}
                        />
                    </section>
                )}

                <nav className="project-toc" aria-label="On this page">
                    <span>On this page</span>
                    <a href="#context">Context</a>
                    <a href="#system">How it works</a>
                    {project.screenshots && (
                        <a href="#screenshots">Screenshots</a>
                    )}
                    {project.verification && (
                        <a href="#verification">Testing evidence</a>
                    )}
                    <a href="#decisions">Engineering decisions</a>
                    <a href="#scope">Limitations</a>
                    <a href="#reflection">Reflection</a>
                </nav>

                <section
                    id="context"
                    className="case-study-section project-content-section"
                >
                    <SectionHeading
                        index="01"
                        eyebrow="Context"
                        title="The problem and the approach"
                    />
                    <div className="project-prose">
                        {project.overview.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>
                </section>

                <section
                    id="system"
                    className="case-study-section project-content-section"
                >
                    <SectionHeading
                        index="02"
                        eyebrow="System flow"
                        title="How it works"
                        description="A simplified view of the user and application flow—not a claim that every step runs in one synchronous request."
                    />
                    <ol className="project-workflow">
                        {project.workflow.map((step, index) => (
                            <li key={step}>
                                <span>
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <strong>{step}</strong>
                                {index < project.workflow.length - 1 && (
                                    <FiArrowRight aria-hidden="true" />
                                )}
                            </li>
                        ))}
                    </ol>
                    <div className="project-architecture-grid">
                        {project.architecture.map((item) => {
                            const Icon = iconMap[item.icon] || FiLayers;
                            return (
                                <article
                                    className="project-architecture-card"
                                    key={item.title}
                                >
                                    <span className="project-architecture-icon">
                                        <Icon aria-hidden="true" />
                                    </span>
                                    <h3>{item.title}</h3>
                                    <p>{item.body}</p>
                                </article>
                            );
                        })}
                    </div>
                </section>

                {project.data && (
                    <section className="case-study-section project-content-section">
                        <SectionHeading
                            index="03"
                            eyebrow="Data model"
                            title="The core domain"
                            description="The main records and the relationships that shape the application."
                        />
                        <div className="project-domain-grid">
                            {project.data.map((item, index) => (
                                <article key={item.name}>
                                    <span>0{index + 1}</span>
                                    <h3>{item.name}</h3>
                                    <p>{item.detail}</p>
                                </article>
                            ))}
                        </div>
                    </section>
                )}

                {project.decisions && (
                    <section
                        id="decisions"
                        className="case-study-section project-content-section"
                    >
                        <SectionHeading
                            index={project.data ? "04" : "03"}
                            eyebrow="Engineering judgement"
                            title="Decisions and trade-offs"
                            description="The reasoning behind the implementation matters as much as the list of technologies."
                        />
                        <div className="project-decision-list">
                            {project.decisions.map((item, index) => (
                                <article key={item.title}>
                                    <div className="project-decision-number">
                                        0{index + 1}
                                    </div>
                                    <div>
                                        <h3>{item.title}</h3>
                                        <div className="project-decision-columns">
                                            <div>
                                                <span>Constraint</span>
                                                <p>{item.context}</p>
                                            </div>
                                            <div>
                                                <span>Decision</span>
                                                <p>{item.decision}</p>
                                            </div>
                                            <div>
                                                <span>Trade-off / outcome</span>
                                                <p>{item.result}</p>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>
                )}

                {project.verification && (
                    <section
                        id="verification"
                        className="case-study-section project-content-section"
                    >
                        <SectionHeading
                            index="05"
                            eyebrow="Quality"
                            title="How I verify the work"
                        />
                        <ul className="project-check-list">
                            {project.verification.map((item) => (
                                <li key={item}>
                                    <FiCheck aria-hidden="true" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        {project.verificationEvidence && (
                            <div className="project-evidence-grid">
                                {project.verificationEvidence.map((item) => (
                                    <article
                                        className="project-evidence-card"
                                        key={item.title}
                                    >
                                        <span>{item.label}</span>
                                        <h3>{item.title}</h3>
                                        <p>{item.detail}</p>
                                        <a
                                            href={item.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {item.link}{" "}
                                            <FiArrowUpRight aria-hidden="true" />
                                        </a>
                                    </article>
                                ))}
                            </div>
                        )}
                    </section>
                )}

                {project.boundaries && (
                    <section
                        id="scope"
                        className="case-study-section project-content-section"
                    >
                        <SectionHeading
                            index={
                                project.verification
                                    ? "06"
                                    : project.data
                                      ? "05"
                                      : "04"
                            }
                            eyebrow="Scope and limitations"
                            title="What this project does—and does not—claim"
                            description="Clear boundaries make the technical story more credible."
                        />
                        <ul className="project-boundary-list">
                            {project.boundaries.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </section>
                )}

                <section
                    id="reflection"
                    className="case-study-section project-content-section project-reflection"
                >
                    <SectionHeading
                        index={String(
                            5 +
                                (project.data ? 1 : 0) +
                                (project.verification ? 1 : 0),
                        ).padStart(2, "0")}
                        eyebrow="Reflection"
                        title="What I learned"
                    />
                    <p>{project.learning}</p>
                </section>

                <section className="project-next-step">
                    <div>
                        <p className="case-study-label">Continue exploring</p>
                        <h2>See another project.</h2>
                        <p>
                            Compare a different part of my development work and
                            the problems I focused on.
                        </p>
                    </div>
                    <a
                        href={`/projects/${next.slug}`}
                        className="project-next-link"
                    >
                        <span>
                            <small>Next case study / {next.number}</small>
                            <strong>{next.title}</strong>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </a>
                </section>

                <footer className="project-detail-footer">
                    <a
                        href={`/projects/${previous.slug}`}
                        className="project-back-link"
                    >
                        <FiArrowLeft aria-hidden="true" /> Previous:{" "}
                        {previous.title}
                    </a>
                    <a href="/#contact" className="text-link">
                        Discuss my work <FiArrowUpRight aria-hidden="true" />
                    </a>
                </footer>
            </div>
        </main>
    );
}

export default ProjectDetail;
