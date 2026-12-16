import {
  Link as RouterLink,
  useRouter,
  useRouterState,
  type LinkComponent,
} from "@tanstack/react-router";
import { crossesAdEntryBoundary } from "@/lib/ad-entry";

type LocationOptions = Parameters<ReturnType<typeof useRouter>["buildLocation"]>[0];

/**
 * Google can append scripts and iframes outside React's route tree. Crossing
 * the placement boundary must swap browser documents, not just route content.
 */
export const SiteLink: LinkComponent<"a"> = (props) => {
  const router = useRouter();
  const currentHref = useRouterState({ select: (state) => state.location.href });
  const nextHref = router.buildLocation(props as LocationOptions).href;
  const reload = props.reloadDocument || crossesAdEntryBoundary(currentHref, nextHref);
  const routerProps = { ...props, reloadDocument: reload } as Parameters<typeof RouterLink>[0];
  return <RouterLink key={reload ? "document" : "client"} {...routerProps} />;
};
