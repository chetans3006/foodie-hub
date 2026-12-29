import React from "react";
import { MapPin } from "lucide-react";

const GITHUB_USER = "chetans3006";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = { userInfo: null, isLoading: true };
  }

  async componentDidMount() {
    this.request = new AbortController();
    try {
      const response = await fetch(
        `https://api.github.com/users/${GITHUB_USER}`,
        { signal: this.request.signal },
      );
      if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
      this.setState({ userInfo: await response.json(), isLoading: false });
    } catch (error) {
      // Props still describe the person if GitHub is unavailable.
      if (error.name !== "AbortError") this.setState({ isLoading: false });
    }
  }

  componentWillUnmount() {
    this.request?.abort();
  }

  render() {
    const { userInfo, isLoading } = this.state;

    if (isLoading) {
      return (
        <div
          role="status"
          aria-label="Loading team"
          className="flex animate-pulse items-center gap-5"
        >
          <div className="h-24 w-24 rounded-full bg-cream-200" />
          <div className="space-y-3">
            <div className="h-5 w-40 rounded bg-cream-200" />
            <div className="h-4 w-24 rounded bg-cream-200" />
          </div>
        </div>
      );
    }

    const name = userInfo?.name || this.props.name;
    const location = userInfo?.location || this.props.location;

    return (
      <div className="flex flex-wrap items-center gap-5">
        {userInfo?.avatar_url ? (
          <img
            className="h-24 w-24 rounded-full object-cover"
            src={userInfo.avatar_url}
            alt={name}
          />
        ) : (
          <span className="grid h-24 w-24 place-items-center rounded-full bg-ink font-display text-4xl font-bold text-white">
            {name.charAt(0)}
          </span>
        )}
        <div>
          <h3 className="text-xl font-bold">{name}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-ink-600">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {location}
          </p>
          <a
            href={`https://github.com/${GITHUB_USER}`}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block font-semibold text-brand-600 underline underline-offset-4"
          >
            View on GitHub
          </a>
        </div>
      </div>
    );
  }
}

export default UserClass;
