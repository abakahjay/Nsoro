import { Flex, Image, Text } from "@chakra-ui/react";
import { useState } from "react";
import useShowToast from "../../hooks/useShowToast";

const GoogleAuth = ({ prefix, needsConsent = false, onNeedConsent = () => {} }) => {
	const [, setError] = useState(null);
	const showToast = useShowToast();

	const handleGoogleAuth = async () => {
		if (needsConsent) return onNeedConsent();
		try {
			// FullBackendd sends the user back to redirect_uri with ?token=<jwt>, which
			// consumeGoogleLoginToken() (utils/auth.js) picks up on page load. The site root is
			// used because it's the one path the static host always serves.
			const redirectUri = `${window.location.origin}/`;
			window.location.href = `${import.meta.env.VITE_API_URL}/api/v1/auth/google?redirect_uri=${encodeURIComponent(redirectUri)}`;
		} catch (err) {
			setError(err.message);
			showToast("Error", err.message, "error");
		}
	};


	return (
		<Flex role="button" tabIndex={0} alignItems={"center"} justifyContent={"center"} cursor={"pointer"} onClick={handleGoogleAuth}>
			<Image src='/google.png' w={5} alt='Google logo' />
			<Text mx='2' color={"brand.400"}>
				{prefix} with Google
			</Text>
		</Flex>
	);
};

export default GoogleAuth;
